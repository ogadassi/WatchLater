document.getElementById('version').textContent = chrome.runtime.getManifest().version;

const slideToggle = document.getElementById('slideOnRemove');
chrome.storage.sync.get({ slideOnRemove: true }, (settings) => {
  slideToggle.checked = settings.slideOnRemove !== false;
});
slideToggle.addEventListener('change', () => {
  chrome.storage.sync.set({ slideOnRemove: slideToggle.checked });
});
