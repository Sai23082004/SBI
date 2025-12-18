===========================================
SBI FAMILY PENSION PROCESSING SYSTEM
===========================================

DESCRIPTION:
A portable website for processing State Bank of India Family Pension applications.
Contains two interconnected forms that auto-fill each other.

FEATURES:
1. Form 1: Annexure III Data Input Sheet
2. Form 2: Comprehensive Application Form (auto-filled from Form 1)
3. No installation required - works from USB drive
4. Classic white/blue SBI theme
5. Print-ready forms
6. Data persistence (saves to browser localStorage)

FILES INCLUDED:
1. index.html          - Homepage with instructions
2. form1.html          - Form 1: Data Input Sheet
3. form2.html          - Form 2: Main Application Form
4. style.css           - Styling (white/blue theme)
5. script.js           - Main JavaScript functions
6. form-handler.js     - Data handling between forms
7. xlsx.full.min.js    - Excel library (for future use)
8. README.txt          - This file

HOW TO USE:
1. Copy all files to a USB drive or any folder
2. Open index.html in any web browser (Chrome, Firefox, Edge, etc.)
3. Click "Start with Form 1" to begin
4. Fill all required fields in Form 1
5. Click "Save & Auto-fill Form 2" button
6. Form 2 will automatically open with all data filled
7. Review Form 2 and use the print buttons to print forms

IMPORTANT NOTES:
- Works 100% offline - no internet connection needed
- Data is saved in browser's localStorage
- Clear browser data to remove saved information
- Forms are designed for A4 printing
- Use latest browser for best experience

AUTO-FILL SYSTEM:
- Form 2 automatically fills from Form 1 data
- Uses hidden numbering system (1, 1A, 1B, 2, etc.)
- All corresponding fields are matched automatically
- Click "Reload Form 1 Data" in Form 2 to refresh

PRINTING:
1. Use the print buttons in each form
2. Forms are print-optimized
3. Use "Print All Forms" to print both forms
4. Adjust print margins in browser if needed

PORTABILITY:
- Copy the entire folder to any USB drive
- Works on Windows, Mac, Linux
- No Python or other software needed
- Just open index.html in any browser

TROUBLESHOOTING:
1. If forms don't auto-fill, check if Form 1 data is saved
2. Clear browser cache if issues persist
3. Ensure JavaScript is enabled in browser
4. Use Chrome or Firefox for best compatibility

FOR DEVELOPERS:
- Field mapping uses data-code attributes
- Form1 uses field_* IDs for backward compatibility
- All data stored in localStorage as JSON
- Easy to extend with additional forms

CONTACT:
For support or enhancements, contact the development team.

===========================================
© 2024 State Bank of India - Internal Use
===========================================