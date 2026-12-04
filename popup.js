const toggle = document.getElementById('toggle');
const ooyoo_close = document.getElementById('close');
const ooyoo_open = document.getElementById('open');

function render(enabled) {
    toggle.checked = enabled;
    ooyoo_close.hidden = enabled;
    ooyoo_open.hidden = !enabled;
}

chrome.storage.local.get('enabled', ({ enabled }) => {
    render(Boolean(enabled));
});

toggle.addEventListener('change', () => {
    render(toggle.checked);
    chrome.storage.local.set({ enabled: toggle.checked });
});