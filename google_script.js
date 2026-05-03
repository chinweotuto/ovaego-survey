/**
 * Google Apps Script to save form data to a Google Sheet.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to sheets.google.com and create a new Blank Spreadsheet.
 * 2. Name the sheet "Ovaego Youth Empowerment Responses".
 * 3. In the first row, create the following headers in columns A to G:
 *    Date, Name, Phone, Occupation, Skills, Location, Description, Categories
 * 4. Click on Extensions > Apps Script in the menu.
 * 5. Delete any code in the script editor and paste ALL of this code.
 * 6. Click the Save icon (floppy disk).
 * 7. Click the "Deploy" button at the top right, then "New deployment".
 * 8. Click the gear icon next to "Select type" and choose "Web app".
 * 9. Set "Description" to "Version 1".
 * 10. Set "Execute as" to "Me (your email)".
 * 11. Set "Who has access" to "Anyone".
 * 12. Click "Deploy".
 * 13. IMPORTANT: You will be asked to "Authorize access". 
 *     - Click "Authorize access".
 *     - Select your Google account.
 *     - Click "Advanced" at the bottom.
 *     - Click "Go to Untitled project (unsafe)".
 *     - Click "Allow".
 * 14. Copy the "Web app URL" provided.
 * 15. Paste that URL into the script.js file in your code folder replacing 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE'.
 */

// =======================================================
// IMPORTANT: Put your Google Sheet ID here!
// You can find it in the URL of your Google Sheet.
// Example: https://docs.google.com/spreadsheets/d/THIS_IS_THE_ID_HERE/edit
// =======================================================
const SPREADSHEET_ID = '1bvO-jOyFQUD3EaCN2gSNhzLqDp3ih_1xo8PZtUacK04';

// Define the name of the sheet we want to write to
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    // Open the specific spreadsheet by its ID
    var doc = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = doc.getSheetByName(SHEET_NAME);
    
    // If sheet doesn't exist, use the first sheet
    if (!sheet) {
      sheet = doc.getSheets()[0];
    }
    
    // Get the timestamp
    var timestamp = new Date();
    
    // Extract parameters from the POST request
    var name = e.parameter.name || "";
    var phone = e.parameter.phone || "";
    var occupation = e.parameter.occupation || "";
    var skills = e.parameter.skills || "";
    var location = e.parameter.location || "";
    var description = e.parameter.description || "";
    var categories = e.parameter.categories || "";
    
    // Append the row to the sheet
    sheet.appendRow([
      timestamp, 
      name, 
      phone, 
      occupation, 
      skills, 
      location, 
      description, 
      categories
    ]);
    
    // Return a success JSON response
    return ContentService
      .createTextOutput(JSON.stringify({"status": "success", "message": "Data saved successfully"}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return an error JSON response
    return ContentService
      .createTextOutput(JSON.stringify({"status": "error", "message": error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (useful for testing if the script is deployed correctly)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({"status": "success", "message": "The web app is running properly!"}))
    .setMimeType(ContentService.MimeType.JSON);
}
