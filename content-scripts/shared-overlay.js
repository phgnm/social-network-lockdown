let timerInterval;

function applyOverlay(endTime) {
    if (document.getElementById('lockdown-overlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'lockdown-overlay';
    overlay.innerHTML = `
    <div class="lockdown-content">
      <h1>You're starting to addict to it, how about quitting it for a bit? :D</h1>
      <div id="lockdown-timer">--:--</div>
    </div>`;
    document.documentElement.appendChild(overlay);

    timerInterval = setInterval(() => {
        const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
        const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
        const secs = (remaining % 60).toString().padStart(2, '0');

        const timerDisplay = document.getElementById('lockdown-timer');
        if (timerDisplay) {
            timerDisplay.innerText = `${mins}:${secs}`;
        }
        if (remaining <= 0) clearInterval(timerInterval);
    }, 1000);
}

function removeOverlay() {
    const overlay = document.getElementById('lockdown-overlay');
    if (overlay) {
        overlay.remove();
    }
    if (timerInterval) clearInterval(timerInterval);
}

chrome.storage.local.get(['isLocked', 'lockoutEndTime'], (data) => {
    if (data.isLocked && Date.now() < data.lockoutEndTime) {
        applyOverlay(data.lockoutEndTime);
    }
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.isLocked) {
        if (changes.isLocked.newValue === true) {
            chrome.storage.local.get(['lockoutEndTime'], (data) => {
                applyOverlay(data.lockoutEndTime);
            });
        } else {
            removeOverlay();
        }
    }
});
