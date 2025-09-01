import {LitElement, html, css} from 'lit';

import {clamp} from './utils.js';
import {DEFAULTS} from './constants.js';

const styles = css`
    :host {
        all: initial;
    }

    :host, * {
        box-sizing: border-box;
    }

    :host {
        position: fixed;
        z-index: 9999;
        pointer-events: none;

        --wc-toaster-font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
        --wc-toaster-text-color: #ffffff;
        --wc-toaster-bg-color: #111827;
        --wc-toaster-info-color: #2563eb;
        --wc-toaster-success-color: #16a34a;
        --wc-toaster-warn-color: #d97706;
        --wc-toaster-error-color: #dc2626;
        --wc-toaster-radius: 8px;
        --wc-toaster-gap: 10px;
        --wc-toaster-padding: 10px 12px;
        --wc-toaster-shadow: 0 10px 25px rgba(0, 0, 0, .25), 0 1px 2px rgba(0, 0, 0, .15);
        --wc-toaster-icon-size: 18px;
        font-family: var(--wc-toaster-font-family);
    }

    :host([position^="top"]) .stack {
        flex-direction: column;
    }

    :host([position^="bottom"]) .stack {
        flex-direction: column-reverse;
    }

    :host([position="top-right"]) {
        top: 0;
        right: 0;
    }

    :host([position="top-left"]) {
        top: 0;
        left: 0;
    }

    :host([position="bottom-right"]) {
        bottom: 0;
        right: 0;
    }

    :host([position="bottom-left"]) {
        bottom: 0;
        left: 0;
    }

    :host([position="top-center"]) {
        top: 0;
        left: 50%;
        transform: translateX(-50%);
    }

    :host([position="bottom-center"]) {
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
    }

    .stack {
        display: flex;
        gap: 8px;
        padding: 8px;
    }

    .toast {
        pointer-events: auto;
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: var(--wc-toaster-gap, 10px);
        min-width: 240px;
        max-width: min(420px, 90vw);
        background: var(--wc-toaster-bg-color, #111827);
        color: var(--wc-toaster-text-color, #fff);
        border-radius: var(--wc-toaster-radius, 8px);
        padding: var(--wc-toaster-padding, 10px 12px);
        box-shadow: var(--wc-toaster-shadow, 0 10px 25px rgba(0, 0, 0, .25), 0 1px 2px rgba(0, 0, 0, .15));
        opacity: 0;
        transform: translateY(8px) scale(.98);
        transition: transform .2s ease, opacity .2s ease, filter .2s ease;

        &.no-icon {
            grid-template-columns: 1fr auto;
        }

        &.show {
            opacity: 1;
            transform: none;
        }
        
        &.info {
            background: var(--wc-toaster-info-color, #2563eb);
        }

        &.success {
            background: var(--wc-toaster-success-color, #16a34a);
        }

        &.warn {
            background: var(--wc-toaster-warn-color, #d97706);
        }

        &.error {
            background: var(--wc-toaster-error-color, #dc2626);
        }
    }

    :host([position^="bottom"]) .toast {
        transform: translateY(-8px) scale(.98);
    }

    @media (prefers-reduced-motion: reduce) {
        .toast {
            transition: none;
        }
    }

    .icon {
        opacity: .9;
        font-size: var(--wc-toaster-icon-size, 18px);
        line-height: 1;
    }

    .message {
        font-size: 14px;
        line-height: 1.3;
    }

    .actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    button {
        &.action,
        &.close {
            pointer-events: auto;
            appearance: none;
            border: none;
            background: transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
            border-radius: 6px;
            padding: 4px 8px;
        }
        
        &.action {
            background: rgba(255, 255, 255, .12);
        }

        &.action:hover {
            background: rgba(255, 255, 255, .18);
        }
        
        &.close {
            opacity: .8;
            font-size: 18px;
            line-height: 1;
            padding: 2px 6px;
        }
        
        &.close:hover {
            opacity: 1;
        }
    }
`;

class WcToaster extends LitElement {
    #max;
    #showIcons;
    #stack;

    static properties = {
        position: {type: String, reflect: true},
        max: {type: Number, reflect: true},
    };

    static styles = styles;

    constructor() {
        super();
        this.position = DEFAULTS.position;
        this.max = DEFAULTS.max;
        this.#max = DEFAULTS.max;
        this.#showIcons = true;
        this.#stack = null;
    }

    get showIcons() {
        return this.#showIcons;
    }

    set showIcons(value) {
        this.#showIcons = !!value;
    }

    render() {
        return html`
          <div class="stack" part="stack" aria-live="polite"></div>
        `;
    }

    firstUpdated(changedProperties) {
        this.#stack = this.renderRoot.querySelector('.stack');
        this.#applyAriaFromPosition();
    }

    updated(changed) {
        if (changed.has('position')) this.#applyAriaFromPosition();
        if (changed.has('max')) this.#max = clamp(parseInt(this.max ?? DEFAULTS.max, 10) || DEFAULTS.max, 1, 20);
    }

    /**
     * Show a toast
     * @param {string|Node} message
     * @param {object} [options]
     */
    show(message, options = {}) {
        const variant = options.variant || 'info';
        const vconf = DEFAULTS.variants[variant] || DEFAULTS.variants.info;
        const duration = Math.max(0, options.duration ?? vconf.duration);
        const dismissible = options.dismissible !== false;
        const icon = options.icon ?? this.#defaultIcon(variant);
        const action = options.action;
        const showIcons = options.showIcons ?? this.#showIcons;

        const toast = document.createElement('div');
        toast.className = `toast ${variant}`;
        toast.setAttribute('part', `toast ${variant}`);
        toast.setAttribute('role', variant === 'error' || variant === 'warn' ? 'alert' : 'status');
        toast.setAttribute('aria-live', variant === 'error' || variant === 'warn' ? 'assertive' : 'polite');
        toast.tabIndex = -1;

        const iconEl = document.createElement('div');
        iconEl.className = 'icon';
        iconEl.setAttribute('part', 'icon');
        if (showIcons && icon) iconEl.textContent = icon;

        const msgEl = document.createElement('div');
        msgEl.className = 'message';
        msgEl.setAttribute('part', 'message');
        if (typeof message === 'string') {
            msgEl.textContent = message;
        } else if (message instanceof Node) {
            msgEl.appendChild(message);
        } else {
            msgEl.textContent = String(message);
        }

        const actionsEl = document.createElement('div');
        actionsEl.className = 'actions';
        actionsEl.setAttribute('part', 'actions');

        if (action && action.label) {
            const btn = document.createElement('button');
            btn.className = 'action';
            btn.setAttribute('part', 'action');
            btn.type = 'button';
            btn.textContent = action.label;
            btn.addEventListener('click', (e) => {
                try {
                    action.onClick && action.onClick(e);
                } catch (_) { /* noop */
                }
                this.#dismiss(toast);
            });
            actionsEl.appendChild(btn);
        }

        if (dismissible) {
            const close = document.createElement('button');
            close.className = 'close';
            close.setAttribute('aria-label', 'Dismiss');
            close.setAttribute('part', 'close');
            close.type = 'button';
            close.innerHTML = '\u00D7';
            close.addEventListener('click', () => this.#dismiss(toast));
            actionsEl.appendChild(close);
        }

        if (!showIcons) {
            toast.classList.add('no-icon');
            toast.append(msgEl, actionsEl);
        } else {
            toast.append(iconEl, msgEl, actionsEl);
        }

        const willOverflow = (this.#stack?.children.length || 0) >= this.#max;
        if (willOverflow) {
            // remove oldest
            const oldest = this.#stack?.firstElementChild;
            if (oldest) this.#dismiss(oldest, {immediate: true});
        }

        const insertAtEnd = (this.position || DEFAULTS.position).startsWith('top');
        if (insertAtEnd) this.#stack?.appendChild(toast); else this.#stack?.insertBefore(toast, this.#stack.firstChild);

        requestAnimationFrame(() => toast.classList.add('show'));

        let remaining = duration;
        let timerId = null;
        let lastStart = 0;
        let isHovered = false;

        const startTimer = () => {
            if (isHovered) return;
            if (remaining > 0 && !timerId) {
                lastStart = performance.now();
                timerId = setTimeout(() => this.#dismiss(toast), remaining);
            }
        };
        const pauseTimer = () => {
            if (timerId) {
                clearTimeout(timerId);
                timerId = null;
                const elapsed = performance.now() - lastStart;
                remaining = Math.max(0, remaining - elapsed);
            }
        };

        toast.addEventListener('mouseenter', () => {
            isHovered = true;
            pauseTimer();
        });
        toast.addEventListener('mouseleave', () => {
            isHovered = false;
            startTimer();
        });
        // Defer starting the timer to allow immediate interactions (e.g., hover) to pause it reliably
        requestAnimationFrame(() => setTimeout(startTimer, 0));

        return toast;
    }

    static ensure() {
        let el = document.querySelector('wc-toaster');
        if (!el) {
            el = document.createElement('wc-toaster');
            document.body.appendChild(el);
        }
        return el;
    }

    #applyAriaFromPosition() {
        if (this.#stack) this.#stack.setAttribute('aria-live', 'polite');
    }

    #dismiss(toast, opts = {}) {
        if (!toast || !toast.classList) return;
        if (opts.immediate) {
            toast.remove();
            return;
        }
        toast.classList.remove('show');
        const onEnd = () => {
            toast.removeEventListener('transitionend', onEnd);
            toast.remove();
        };
        toast.addEventListener('transitionend', onEnd);
        // Fallback in case transitionend doesn't fire
        setTimeout(onEnd, 300);
    }

    #defaultIcon(variant) {
        switch (variant) {
            case 'success':
                return '✓';
            case 'warn':
                return '⚠';
            case 'error':
                return '⛔';
            default:
                return 'ℹ';
        }
    }
}

if (!customElements.get('wc-toaster')) {
    customElements.define('wc-toaster', WcToaster);
}

const WcToasterAPI = {
    show: (message, options) => WcToaster.ensure().show(message, options),
    info: (message, options = {}) => WcToaster.ensure().show(message, {...options, variant: 'info'}),
    success: (message, options = {}) => WcToaster.ensure().show(message, {...options, variant: 'success'}),
    warn: (message, options = {}) => WcToaster.ensure().show(message, {...options, variant: 'warn'}),
    error: (message, options = {}) => WcToaster.ensure().show(message, {...options, variant: 'error'}),
    setPosition: (position) => WcToaster.ensure().setAttribute('position', position),
    setShowIcons: (value) => {
        WcToaster.ensure().showIcons = !!value;
    },
};

try {
    if (typeof window !== 'undefined') {
        window.WcToaster = window.WcToaster || WcToasterAPI;
    }
} catch (e) {
    console.error('WcToaster: Unable to set window.WcToaster', e);
}

export {WcToaster, WcToasterAPI};
export default WcToasterAPI;
