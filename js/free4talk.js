/**
 * Free4Talk External App SDK Wrapper
 * Strictly follows the Free4Talk Integration Guide & Before You Start policies:
 * - Validates event.source === window.parent and event.origin === PARENT_ORIGIN
 * - Registers message listener before sending CMD=READY (sent exactly once)
 * - Handles ME, PARTICIPANT_LIST, DISPLAY_MODE, READY, MESSAGE
 * - Implements deterministic Effective Host handoff when OWNER leaves
 * - Renders participant names & avatars exclusively via Free4Talk's sandboxed iframe
 * - Falls back cleanly to a local standalone preview mode when opened directly outside an iframe
 */
(function (global) {
  'use strict';

  const isLocalDevServer =
    window.location.href.indexOf('http://localhost:3456/') === 0;
  const ALLOWED_ORIGINS = isLocalDevServer
    ? ['http://localhost:6969']
    : ['https://www.free4talk.com', 'https://free4talk.com'];
  let activeParentOrigin = ALLOWED_ORIGINS[0];

  const COMMAND = {
    ME: 'ME',
    PARTICIPANT_LIST: 'PARTICIPANT_LIST',
    DISPLAY_MODE: 'DISPLAY_MODE',
    READY: 'READY',
    MESSAGE: 'MESSAGE',
  };

  const PROTOCOL = {
    TCP: 'TCP',
    UDP: 'UDP',
  };

  class Free4TalkBridge {
    constructor() {
      this.isEmbedded = window.self !== window.top;
      this.readySent = false;
      this.isReady = false;
      this.me = null; // { id, role }
      this.participants = []; // [{ id, role }]
      this.displayMode = 'NORMAL'; // 'NORMAL' | 'MINIMIZED'
      this.listeners = new Map();

      this._onWindowMessage = this._onWindowMessage.bind(this);
    }

    on(eventName, handler) {
      if (!this.listeners.has(eventName)) {
        this.listeners.set(eventName, new Set());
      }
      this.listeners.get(eventName).add(handler);
      return () => this.off(eventName, handler);
    }

    off(eventName, handler) {
      const set = this.listeners.get(eventName);
      if (set) set.delete(handler);
    }

    emit(eventName, payload) {
      const set = this.listeners.get(eventName);
      if (!set) return;
      set.forEach((fn) => {
        try {
          fn(payload);
        } catch (err) {
          console.error('[Free4TalkBridge] listener error:', err);
        }
      });
    }

    /**
     * Initialize the bridge. Must be called after registering event listeners.
     */
    init() {
      if (this.isEmbedded) {
        window.addEventListener('message', this._onWindowMessage);
        this._sendReadyOnce();
        // Safety fallback: if embedded inside a non-Free4Talk iframe (e.g. preview pane)
        // that never responds with Free4Talk READY, unlock standalone host mode after 2s
        // so the UI never freezes.
        setTimeout(() => {
          if (!this.isReady) {
            this.isEmbedded = false;
            this.me = { id: 'local-preview-host', role: 'OWNER' };
            this.participants = [{ id: 'local-preview-host', role: 'OWNER' }];
            this.displayMode = 'NORMAL';
            this.emit('me', this.me);
            this.emit('participants', this.participants);
            this.emit('displayMode', this.displayMode);
            this.isReady = true;
            this.emit('ready', { standalone: true });
          }
        }, 2000);
      } else {
        // Standalone local preview mode (outside Free4Talk iframe)
        // Never asks for personal info; uses a synthetic local preview ID.
        this.me = { id: 'local-preview-host', role: 'OWNER' };
        this.participants = [
          { id: 'local-preview-host', role: 'OWNER' },
        ];
        this.displayMode = 'NORMAL';
        setTimeout(() => {
          this.emit('me', this.me);
          this.emit('participants', this.participants);
          this.emit('displayMode', this.displayMode);
          this.isReady = true;
          this.emit('ready', { standalone: true });
        }, 50);
      }
    }

    _postToParent(payload) {
      if (!this.isEmbedded || !window.parent) return;
      window.parent.postMessage(payload, activeParentOrigin);
    }

    _sendReadyOnce() {
      if (this.readySent) return;
      this.readySent = true;
      ALLOWED_ORIGINS.forEach((origin) => {
        try {
          window.parent.postMessage({ cmd: COMMAND.READY }, origin);
        } catch (_) {}
      });
    }

    _onWindowMessage(event) {
      if (event.source !== window.parent) return;
      if (!ALLOWED_ORIGINS.includes(event.origin)) return;
      activeParentOrigin = event.origin;

      const message = event.data;
      if (!message || typeof message !== 'object') return;

      const { cmd, from, data } = message;

      switch (cmd) {
        case COMMAND.ME:
          if (data && data.id) {
            this.me = { id: String(data.id), role: data.role || 'GUEST' };
            this.emit('me', this.me);
          }
          break;

        case COMMAND.PARTICIPANT_LIST:
          if (Array.isArray(data)) {
            this.participants = data
              .filter((p) => p && p.id)
              .map((p) => ({ id: String(p.id), role: p.role || 'GUEST' }));
            this.emit('participants', this.participants);
          }
          break;

        case COMMAND.DISPLAY_MODE:
          if (data === 'NORMAL' || data === 'MINIMIZED') {
            this.displayMode = data;
            this.emit('displayMode', this.displayMode);
          }
          break;

        case COMMAND.READY:
          if (!this.isReady) {
            this.isReady = true;
            this.emit('ready', { standalone: false });
          }
          break;

        case COMMAND.MESSAGE:
          // Always trust `from` supplied by Free4Talk parent, never inside `data`
          if (from && data !== undefined) {
            this.emit('message', { from: String(from), data });
          }
          break;

        default:
          break;
      }
    }

    /**
     * Deterministic Effective Host election:
     * 1. If an active participant has role === 'OWNER', they are Host.
     * 2. If OWNER left, Free4Talk does not auto-transfer ownership;
     *    all clients deterministically elect the lexicographically smallest active ID.
     */
    getEffectiveHostId() {
      if (!this.participants.length) {
        return this.me ? this.me.id : null;
      }
      const owner = this.participants.find((p) => p.role === 'OWNER');
      if (owner) return owner.id;
      const sorted = [...this.participants].sort((a, b) =>
        a.id.localeCompare(b.id)
      );
      return sorted[0].id;
    }

    isEffectiveHost() {
      if (!this.me) return false;
      return this.me.id === this.getEffectiveHostId();
    }

    isOriginalOwner() {
      return Boolean(this.me && this.me.role === 'OWNER');
    }

    getOtherParticipantIds() {
      if (!this.me) return [];
      return this.participants
        .filter((p) => p.id !== this.me.id)
        .map((p) => p.id);
    }

    sendTcp(to, data) {
      this._send(to, data, PROTOCOL.TCP);
    }

    sendUdp(to, data) {
      this._send(to, data, PROTOCOL.UDP);
    }

    broadcastTcp(data) {
      const targets = this.getOtherParticipantIds();
      if (!targets.length) return;
      this._send(targets, data, PROTOCOL.TCP);
    }

    broadcastUdp(data) {
      const targets = this.getOtherParticipantIds();
      if (!targets.length) return;
      this._send(targets, data, PROTOCOL.UDP);
    }

    _send(to, data, protocol) {
      if (!this.isEmbedded) return;
      const targetStr = Array.isArray(to) ? to.filter(Boolean).join('|') : String(to || '');
      if (!targetStr) return;
      this._postToParent({
        cmd: COMMAND.MESSAGE,
        protocol,
        to: targetStr,
        data,
      });
    }

    /**
     * Create a Free4Talk-compliant sandboxed profile iframe for name or avatar.
     * Uses only supported style query parameters from Integration-Guide.md.
     */
    createProfileElement(type, id, styleParams = {}, boxStyle = {}) {
      if (!this.isEmbedded) {
        // Standalone local preview placeholder
        const el = document.createElement('span');
        if (type === 'avatar') {
          el.className = 'preview-avatar';
          el.textContent = id === 'local-preview-host' ? 'H' : 'G';
          if (boxStyle.width) el.style.width = boxStyle.width;
          if (boxStyle.height) el.style.height = boxStyle.height;
        } else {
          el.className = 'preview-name';
          el.textContent =
            id === 'local-preview-host' ? 'Preview Host' : `Guest ${id.slice(-3)}`;
        }
        return el;
      }

      const params = new URLSearchParams({ type, id });
      Object.entries(styleParams).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          params.set(k, String(v));
        }
      });

      const iframe = document.createElement('iframe');
      iframe.src = `${activeParentOrigin}/external-app-client.html?${params.toString()}`;
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('title', type === 'avatar' ? 'Participant Avatar' : 'Participant Name');
      iframe.style.border = 'none';
      iframe.style.background = 'transparent';
      iframe.style.display = 'block';
      iframe.style.pointerEvents = 'none';
      Object.entries(boxStyle).forEach(([k, v]) => {
        iframe.style[k] = v;
      });
      return iframe;
    }
  }

  global.Free4TalkBridge = Free4TalkBridge;
})(window);
