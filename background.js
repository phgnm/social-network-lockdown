const LOCK_DURATION = 5 * 60 * 1000 // 5 minutes in milliseconds

chrome.storage.onChanged.addListener((changes) => {
    if (changes.isLocked?.newValue === true) {
        const endTime = Date.now() + LOCK_DURATION;
        chrome.storage.local.set({ lockoutEndTime: endTime });
        chrome.alarms.create('unlockSession', { delayInMinutes: 5 });
    }
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'unlockSession') {
    chrome.storage.local.set({ 
      isLocked: false, 
      ytCount: 0, fbCount: 0, ttCount: 0, igCount: 0 
    });
  }
});