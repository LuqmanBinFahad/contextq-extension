// scripts/content.js
// Listen for text selection
document.addEventListener('mouseup', function(event) {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText.length > 0) {
        // Show a custom button near the selection
        showPopupButton(event.clientX, event.clientY, selectedText);
    }
});

// --- ADD THESE MISSING FUNCTIONS ---
function removePopupButton() {
    const existingButton = document.getElementById('contextq-button');
    if (existingButton) {
        existingButton.remove();
    }
}

function removeTooltip() {
    const existingTooltip = document.getElementById('contextq-tooltip');
    if (existingTooltip) {
        existingTooltip.remove();
    }
}
// --- END OF MISSING FUNCTIONS ---

function showPopupButton(x, y, text) {
    // Remove any existing button first
    removePopupButton();
    
    // Create and style the button
    const button = document.createElement('button');
    button.id = 'contextq-button';
    button.textContent = 'Q'; // Or use a magnifying glass icon
    button.style.position = 'absolute';
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.style.zIndex = '10000';
    
    // Add click event to the button
    button.addEventListener('click', function() {
        // Send the selected text to the background script
        chrome.runtime.sendMessage({action: "getDefinition", text: text}, (response) => {
            // Show the tooltip with the response
            showTooltip(x, y, response);
        });
        // Remove the button after click
        removePopupButton();
    });
    
    document.body.appendChild(button);
}

function showTooltip(x, y, data) {
    // Remove any existing tooltip first
    removeTooltip();
    
    // Create and display a tooltip with the API response data
    const tooltip = document.createElement('div');
    tooltip.id = 'contextq-tooltip';
    tooltip.innerHTML = `<h3>${data.word}</h3><p>${data.meaning}</p>`; // Structure based on API response
    // ... add styling and positioning logic ...
    document.body.appendChild(tooltip);
}