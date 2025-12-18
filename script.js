// Main JavaScript for SBI Family Pension Portal

// Initialize when document is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeSystem();
});

function initializeSystem() {
    console.log('SBI Family Pension System Initialized');
    
    // Set current date in any date fields that need it
    setCurrentDates();
    
    // Initialize any tooltips or help text
    initializeHelpText();
    
    // Check for saved data
    checkForSavedData();
}

function setCurrentDates() {
    const today = new Date().toISOString().split('T')[0];
    
    // Set today's date in fields with class 'today-date'
    const todayFields = document.querySelectorAll('.today-date');
    todayFields.forEach(field => {
        if (!field.value) {
            field.value = today;
        }
    });
    
    // Set current year in year fields
    const currentYear = new Date().getFullYear();
    const yearFields = document.querySelectorAll('.current-year');
    yearFields.forEach(field => {
        field.textContent = currentYear;
    });
}

function initializeHelpText() {
    // Add help text for required fields
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.title) {
            field.title = 'This field is required';
        }
    });
}

function checkForSavedData() {
    const hasData = localStorage.getItem('form1Data');
    if (hasData) {
        console.log('Found saved form data');
        // You can add a notification or badge to indicate saved data exists
    }
}

// Form validation utility
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    let firstInvalidField = null;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--error)';
            isValid = false;
            if (!firstInvalidField) {
                firstInvalidField = field;
            }
        } else {
            field.style.borderColor = '';
        }
    });
    
    if (!isValid && firstInvalidField) {
        firstInvalidField.focus();
        showMessage('Please fill all required fields marked in red.', 'error');
    }
    
    return isValid;
}

// Show message to user
function showMessage(text, type = 'info', duration = 5000) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.user-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const message = document.createElement('div');
    message.className = `user-message message ${type}`;
    message.innerHTML = `
        <i class="fas fa-${getIconForType(type)}"></i>
        <span>${text}</span>
    `;
    
    // Style the message
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    // Auto-remove after duration
    if (duration > 0) {
        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => message.remove(), 300);
        }, duration);
    }
    
    return message;
}

function getIconForType(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Data export/import functions
function exportToJSON(data, filename = 'sbi-data') {
    try {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMessage('Data exported successfully!', 'success');
        return true;
    } catch (error) {
        console.error('Export error:', error);
        showMessage('Error exporting data', 'error');
        return false;
    }
}

function importFromJSON(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                showMessage('Data imported successfully!', 'success');
                resolve(data);
            } catch (error) {
                showMessage('Invalid file format', 'error');
                reject(error);
            }
        };
        reader.onerror = () => {
            showMessage('Error reading file', 'error');
            reject(new Error('File read error'));
        };
        reader.readAsText(file);
    });
}

// Print utility
function printElement(elementId) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.error('Element not found:', elementId);
        return;
    }
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>Print - SBI Family Pension</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                @media print {
                    body { margin: 0; }
                }
            </style>
        </head>
        <body>
            ${element.innerHTML}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all saved data? This action cannot be undone.')) {
        localStorage.clear();
        showMessage('All data cleared successfully!', 'success');
        
        // Reload page if on form pages
        if (window.location.pathname.includes('form1.html') || 
            window.location.pathname.includes('form2.html')) {
            setTimeout(() => location.reload(), 1500);
        }
    }
}

// Make functions available globally
window.validateForm = validateForm;
window.showMessage = showMessage;
window.exportToJSON = exportToJSON;
window.importFromJSON = importFromJSON;
window.printElement = printElement;
window.clearAllData = clearAllData;