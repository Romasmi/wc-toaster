import { expect, aTimeout, nextFrame } from '@open-wc/testing';
import { WcToaster, WcToasterAPI } from '../src/toaster.js';

const cleanup = () => {
  document.querySelectorAll('wc-toaster').forEach(el => el.remove());
};

const rAF = () => new Promise(resolve => requestAnimationFrame(resolve));

describe('WcToaster', () => {
  beforeEach(() => {
    cleanup();
  });

  afterEach(() => {
    cleanup();
  });

  it('ensure() creates a singleton and appends to body', async () => {
    const el1 = WcToaster.ensure();
    expect(el1).to.be.instanceOf(WcToaster);
    await el1.updateComplete;
    const el2 = WcToaster.ensure();
    expect(el2).to.equal(el1);
    expect(document.querySelectorAll('wc-toaster').length).to.equal(1);
  });

  it('show() creates a toast with expected classes and ARIA for info', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('Hello info', { variant: 'info', duration: 0 });
    await rAF();
    expect(toast.classList.contains('toast')).to.be.true;
    expect(toast.classList.contains('info')).to.be.true;
    expect(toast.getAttribute('role')).to.equal('status');
    expect(toast.getAttribute('aria-live')).to.equal('polite');
    const stack = el.shadowRoot.querySelector('.stack');
    expect(stack.contains(toast)).to.be.true;
  });

  it('show() creates a toast with expected ARIA for error', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('Oops', { variant: 'error', duration: 0 });
    await rAF();
    expect(toast.getAttribute('role')).to.equal('alert');
    expect(toast.getAttribute('aria-live')).to.equal('assertive');
  });

  it('respects showIcons=false per call (no .icon and has .no-icon class)', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('No icon', { showIcons: false, duration: 0 });
    await rAF();
    expect(toast.classList.contains('no-icon')).to.be.true;
    expect(toast.querySelector('.icon')).to.equal(null);
  });

  it('inserts at end for top-right (default) and at start for bottom-right', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const t1 = el.show('one', { duration: 0 });
    const t2 = el.show('two', { duration: 0 });
    await rAF();
    const stack1 = el.shadowRoot.querySelector('.stack');
    expect(stack1.children[0]).to.equal(t1);
    expect(stack1.children[1]).to.equal(t2);

    el.setAttribute('position', 'bottom-right');
    await el.updateComplete;
    const t3 = el.show('three', { duration: 0 });
    await rAF();
    const stack2 = el.shadowRoot.querySelector('.stack');
    expect(stack2.firstElementChild).to.equal(t3);
  });

  it('removes oldest when exceeding max and respects clamped max', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    el.max = 1; // will clamp to at least 1
    await el.updateComplete;

    const a = el.show('A', { duration: 0 });
    await rAF();
    const b = el.show('B', { duration: 0 });
    await rAF();
    const stack = el.shadowRoot.querySelector('.stack');
    expect(stack.children.length).to.equal(1);
    expect(stack.firstElementChild).to.equal(b);
    expect(a.isConnected).to.be.false;
  });

  it('dismisses via close button', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('Dismiss me', { duration: 0 });
    await rAF();
    const close = toast.querySelector('button.close');
    expect(close).to.exist;
    close.click();
    await aTimeout(350);
    expect(document.body.contains(toast)).to.be.false;
  });

  it('action button calls onClick and dismisses the toast', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    let called = 0;
    const toast = el.show('With action', {
      action: {
        label: 'Do',
        onClick: () => { called++; },
      },
      duration: 0,
    });
    await rAF();
    const actionBtn = toast.querySelector('button.action');
    expect(actionBtn).to.exist;
    actionBtn.click();
    await aTimeout(350);
    expect(called).to.equal(1);
    expect(document.body.contains(toast)).to.be.false;
  });

  it('supports Node message and string message', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;

    const nodeMsg = document.createElement('span');
    nodeMsg.textContent = 'Node content';
    const toast1 = el.show(nodeMsg, { duration: 0 });
    await rAF();
    const message1 = toast1.querySelector('.message');
    expect(message1.firstElementChild).to.equal(nodeMsg);

    const toast2 = el.show('String content', { duration: 0 });
    await rAF();
    const message2 = toast2.querySelector('.message');
    expect(message2.textContent).to.equal('String content');
  });

  it('auto-dismisses after duration', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('Short lived', { duration: 30 });
    await aTimeout(350);
    expect(toast.isConnected).to.be.false;
  });

  it('pauses auto-dismiss on hover and resumes on mouseleave', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const toast = el.show('Hover me', { duration: 80 });
    toast.dispatchEvent(new Event('mouseenter'));
    await aTimeout(120);
    expect(toast.isConnected).to.be.true;
    toast.dispatchEvent(new Event('mouseleave'));
    await aTimeout(350);
    expect(toast.isConnected).to.be.false;
  });

  it('stack has aria-live="polite"', async () => {
    const el = WcToaster.ensure();
    await el.updateComplete;
    const stack = el.shadowRoot.querySelector('.stack');
    expect(stack.getAttribute('aria-live')).to.equal('polite');
  });
});
