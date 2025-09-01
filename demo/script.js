const msg = document.querySelector('#msg');
const variant = document.querySelector('#variant');
const duration = document.querySelector('#duration');
const position = document.querySelector('#position');
const toaster = document.querySelector('#demo-toaster');

document.querySelector('#show').addEventListener('click', () => {
    const text = msg.value;
    const dur = parseInt(duration.value || '0', 10);
    const v = variant.value;
    window.WcToaster.show(text, {
        variant: v,
        duration: isNaN(dur) ? undefined : dur,
        action: {label: 'Undo', onClick: () => alert('Undo clicked')},
    });
});

document.querySelector('#info').addEventListener('click', () => window.WcToaster.info('Info message'));
document.querySelector('#success').addEventListener('click', () => window.WcToaster.success('Success message'));
document.querySelector('#warn').addEventListener('click', () => window.WcToaster.warn('Warning message'));
document.querySelector('#error').addEventListener('click', () => window.WcToaster.error('Error message'));

position.addEventListener('change', () => {
    toaster.setAttribute('position', position.value);
});
