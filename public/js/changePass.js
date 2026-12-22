document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#myForm74 .cp-password-toggle').forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const input = toggle.parentElement.querySelector('input');
            const icon = toggle.querySelector('i');
            const showing = input.type === 'text';

            input.type = showing ? 'password' : 'text';
            toggle.setAttribute('aria-pressed', String(!showing));
            toggle.setAttribute('aria-label', `${showing ? 'Show' : 'Hide'} ${toggle.dataset.passwordLabel}`);
            icon.className = showing ? 'ri-eye-off-line' : 'ri-eye-line';
        });
    });
});
