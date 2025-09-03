// scripts/background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getDefinition') {
        const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${request.text}`;
        
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                // Format the data for the tooltip
                const meaning = data[0]?.meanings[0]?.definitions[0]?.definition || 'No definition found.';
                sendResponse({ word: request.text, meaning: meaning });
            })
            .catch(error => {
                console.error('API Error:', error);
                sendResponse({ error: 'Failed to fetch definition.' });
            });
        return true; // Indicates we wish to send a response asynchronously
    }
});