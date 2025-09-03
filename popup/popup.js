// popup/popup.js
document.addEventListener('DOMContentLoaded', function() {
    const apiSelector = document.getElementById('api-selector');
    const aiKeySection = document.getElementById('ai-key-section');
    const apiKeyInput = document.getElementById('api-key');
    const saveBtn = document.getElementById('save-btn');
    const saveStatus = document.getElementById('save-status');

    // Load saved settings when the popup opens
    chrome.storage.sync.get(['source', 'apiKey'], function(data) {
        apiSelector.value = data.source || 'dictionary';
        apiKeyInput.value = data.apiKey || '';
        toggleKeyVisibility();
    });

    // Show API key field only if an AI source is selected
    apiSelector.addEventListener('change', toggleKeyVisibility);

    function toggleKeyVisibility() {
        aiKeySection.style.display = (apiSelector.value === 'openai') ? 'block' : 'none';
    }

    // Save the settings
    saveBtn.addEventListener('click', function() {
        const settings = {
            source: apiSelector.value,
            apiKey: apiKeyInput.value
        };

        chrome.storage.sync.set(settings, function() {
            // Show a confirmation message
            saveStatus.textContent = 'Saved!';
            setTimeout(() => {
                saveStatus.textContent = '';
            }, 1500);
        });
    });
});