// Form Data Handler for SBI Family Pension Forms

class FormDataManager {
    constructor() {
        this.fieldMappings = {
            // Applicant Details
            '1': 'field_1',      // Name
            '1A': 'field_1A',    // DOB
            '1B': 'field_1B',    // Age
            '1C': 'field_1C',    // Pension A/c No
            '1D': 'field_1D',    // Branch
            '1E': 'field_1E',    // Branch Code
            '1F': 'field_1F',    // Mobile
            '1G': 'field_1G',    // Email
            '1H': 'field_1H',    // Address - Door No
            '1I': 'field_1I',    // Street
            '1J': 'field_1J',    // Town/Place
            '1K': 'field_1K',    // District
            '1L': 'field_1L',    // PIN Code
            '1M': 'field_1M',    // Occupation
            '1N': 'field_1N',    // Income
            
            // Deceased Details
            '2': 'field_2',      // Name
            '2B': 'field_2B',    // Pension A/c No
            '2C': 'field_2C',    // Branch
            '2D': 'field_2D',    // Branch Code
            '2E': 'field_2E',    // P.F. No.
            '2F': 'field_2F',    // Date of death
            '2G': 'field_2G',    // Died due to
            '2H': 'field_2H',    // DOB of deceased
            
            // Branch Details
            '3': 'field_3',      // Pension Paying Branch
            '3A': 'field_3A',    // Branch Code
            '3B': 'field_3B',    // Branch Address
            '3C': 'field_3C',    // Street 1
            '3D': 'field_3D',    // Place
            '3E': 'field_3E',    // District
            '3F': 'field_3F',    // PIN Code
            '3G': 'field_3G',    // STD Code
            '3H': 'field_3H',    // Phone
            
            // CM (HR) Address
            '4': 'field_4',      // Address
            '4A': 'field_4A',    // Street 1
            '4B': 'field_4B',    // Place
            '4C': 'field_4C',    // District
            '4D': 'field_4D',    // PIN Code
            '4E': 'field_4E',    // Mobile
            '4F': 'field_4F',    // Email
            
            // Place and Date
            '5': 'field_5',      // Place
            '5A': 'field_5A',    // Date
            
            // Life Membership
            '6': 'field_6',      // Life Membership No
            
            // Nominee Details
            '7': 'field_7',      // Nominee Name
            '7A': 'field_7A',    // S/o D/o W/o
            '7B': 'field_7B',    // DOB
            '7C': 'field_7C',    // Relationship
            '7D': 'field_7D',    // Address
            
            // Loan Details
            '2H_loan': 'field_2H_loan', // Loan A/c No 1
            '2I': 'field_2I',    // Outstandings 1
            '2J': 'field_2J',    // Loan A/c No 2
            '2K': 'field_2K',    // Outstandings 2
            '2L': 'field_2L',    // Housing Branch
            '2M': 'field_2M',    // Branch Code
            '2N': 'field_2N',    // Branch Address
            '2O': 'field_2O',    // Street 1
            '2P': 'field_2P',    // Place
            '2Q': 'field_2Q',    // District
            '2R': 'field_2R',    // PIN Code
            '2S': 'field_2S',    // STD Code
            '2T': 'field_2T',    // Phone
            '2U': 'field_2U',    // Email
            
            // SBI Life Office
            '8': 'field_8'       // SBI Life Address
        };
    }
    
    // Get all data from Form 1
    collectForm1Data() {
        const data = {};
        
        // Collect from data-code attributes
        const elements = document.querySelectorAll('[data-code]');
        elements.forEach(element => {
            if (element.dataset.code && element.value !== undefined) {
                data[element.dataset.code] = element.value;
            }
        });
        
        // Also collect from field_* IDs
        const fieldElements = document.querySelectorAll('[id^="field_"]');
        fieldElements.forEach(element => {
            const fieldId = element.id.replace('field_', '');
            if (fieldId && element.value !== undefined) {
                data[fieldId] = element.value;
            }
        });
        
        return data;
    }
    
    // Save Form 1 data to localStorage
    saveForm1Data() {
        const data = this.collectForm1Data();
        localStorage.setItem('form1Data', JSON.stringify(data));
        console.log('Form 1 data saved:', data);
        return data;
    }
    
    // Load Form 1 data from localStorage
    loadForm1Data() {
        const savedData = localStorage.getItem('form1Data');
        if (savedData) {
            try {
                return JSON.parse(savedData);
            } catch (error) {
                console.error('Error parsing saved data:', error);
                return {};
            }
        }
        return {};
    }
    
    // Auto-fill Form 2 with Form 1 data
    autoFillForm2() {
        const form1Data = this.loadForm1Data();
        if (!form1Data || Object.keys(form1Data).length === 0) {
            console.warn('No Form 1 data found');
            return false;
        }
        
        let filledCount = 0;
        
        // Fill input fields with data-code attributes
        const inputs = document.querySelectorAll('input[data-code], textarea[data-code], select[data-code]');
        inputs.forEach(input => {
            const code = input.dataset.code;
            if (form1Data[code] !== undefined && form1Data[code] !== null && form1Data[code] !== '') {
                input.value = form1Data[code];
                filledCount++;
            }
        });
        
        // Fill data-display spans
        const displays = document.querySelectorAll('.data-display');
        displays.forEach(display => {
            const code = display.dataset.code;
            if (form1Data[code] !== undefined && form1Data[code] !== null && form1Data[code] !== '') {
                display.textContent = form1Data[code];
            }
        });
        
        console.log(`Auto-filled ${filledCount} fields in Form 2`);
        return filledCount > 0;
    }
    
    // Calculate derived fields (age, etc.)
    calculateDerivedFields(data) {
        const result = { ...data };
        
        // Calculate age from DOB
        if (data['1A']) {
            const birthDate = new Date(data['1A']);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            result['1B'] = age.toString();
        }
        
        // Auto-fill place of execution if not set
        if (!data['5'] && data['1J']) {
            result['5'] = data['1J'];
        }
        
        return result;
    }
    
    // Validate Form 1 data
    validateForm1Data() {
        const data = this.collectForm1Data();
        const requiredFields = [
            '1', '1A', '1C', '1D', '1E', '1F', '1H', '1I', '1J', '1K', '1L',
            '2', '2B', '2C', '2D', '2E', '2F', '5', '5A'
        ];
        
        const missingFields = [];
        requiredFields.forEach(field => {
            if (!data[field] || data[field].trim() === '') {
                missingFields.push(field);
            }
        });
        
        return {
            isValid: missingFields.length === 0,
            missingFields: missingFields,
            data: data
        };
    }
    
    // Export all data
    exportAllData() {
        const form1Data = this.loadForm1Data();
        const exportData = {
            timestamp: new Date().toISOString(),
            form1Data: form1Data,
            derivedData: this.calculateDerivedFields(form1Data),
            summary: this.generateSummary(form1Data)
        };
        
        return exportData;
    }
    
    // Generate summary
    generateSummary(data) {
        return {
            applicantName: data['1'] || 'Not provided',
            deceasedName: data['2'] || 'Not provided',
            pfNumber: data['2E'] || 'Not provided',
            dateOfDeath: data['2F'] || 'Not provided',
            totalFields: Object.keys(data).length,
            filledFields: Object.values(data).filter(v => v && v.toString().trim()).length
        };
    }
    
    // Clear all data
    clearAllData() {
        localStorage.removeItem('form1Data');
        return true;
    }
}

// Initialize global form manager
const formManager = new FormDataManager();

// Helper functions for global access
function saveCurrentFormData() {
    return formManager.saveForm1Data();
}

function loadAndAutoFillForm2() {
    return formManager.autoFillForm2();
}

function validateCurrentForm() {
    return formManager.validateForm1Data();
}

function getFormSummary() {
    const data = formManager.loadForm1Data();
    return formManager.generateSummary(data);
}

// Export for use in HTML
window.formManager = formManager;
window.saveCurrentFormData = saveCurrentFormData;
window.loadAndAutoFillForm2 = loadAndAutoFillForm2;
window.validateCurrentForm = validateCurrentForm;
window.getFormSummary = getFormSummary;