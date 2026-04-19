# LeafTaps CRM - Comprehensive Test Plan

## Application Overview

LeafTaps is a comprehensive CRM (Customer Relationship Management) system designed for managing leads, contacts, accounts, cases, activities, and orders. The application provides a web-based interface for sales teams to track and manage customer interactions throughout the sales pipeline. The system features user authentication, comprehensive lead management capabilities including creation, search, and viewing functionality, along with integrated calendar and activity tracking.

## Test Scenarios

### 1. Authentication and Login

**Seed:** `tests/seed/auth-setup.spec.ts`

#### 1.1. Successful Login with Valid Credentials

**File:** `tests/authentication/successful-login.spec.ts`

**Steps:**
  1. Navigate to the base URL http://leaftaps.com/opentaps/control/main
    - expect: The page should load and redirect to HTTPS
    - expect: The login page should display with title 'Leaftaps - TestLeaf Automation Platform'
    - expect: Login form should be visible with Username and Password fields
  2. Enter valid username 'democsr2' in the Username field
    - expect: The username should be entered successfully
    - expect: Field should accept the input without errors
  3. Enter valid password 'crmsfa' in the Password field
    - expect: The password should be entered successfully
    - expect: Password should be masked for security
  4. Click the Login button
    - expect: Login should be successful
    - expect: User should be redirected to welcome page
    - expect: Welcome message should display 'Welcome Demo B2C CSR'
    - expect: CRM/SFA link should be visible
  5. Click on CRM/SFA link to access the CRM module
    - expect: Should navigate to CRM dashboard
    - expect: Page title should show 'My Home | opentaps CRM'
    - expect: Main navigation menu should be visible
    - expect: Dashboard should display calendar, shortcuts, and pending activities

#### 1.2. Login with Invalid Username

**File:** `tests/authentication/invalid-username.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page should load successfully
  2. Enter invalid username 'invaliduser' in the Username field
    - expect: Username should be entered in the field
  3. Enter valid password 'crmsfa' in the Password field
    - expect: Password should be entered in the field
  4. Click the Login button
    - expect: Login should fail
    - expect: Error message should be displayed
    - expect: User should remain on login page

#### 1.3. Login with Invalid Password

**File:** `tests/authentication/invalid-password.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page should load successfully
  2. Enter valid username 'democsr2' in the Username field
    - expect: Username should be entered in the field
  3. Enter invalid password 'wrongpass' in the Password field
    - expect: Password should be entered in the field
  4. Click the Login button
    - expect: Login should fail
    - expect: Error message should be displayed
    - expect: User should remain on login page

#### 1.4. Login with Empty Credentials

**File:** `tests/authentication/empty-credentials.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: Login page should load successfully
  2. Leave both Username and Password fields empty
    - expect: Fields should remain empty
  3. Click the Login button
    - expect: Login should fail
    - expect: Validation messages should appear
    - expect: User should remain on login page

### 2. Lead Creation

**Seed:** `tests/seed/authenticated-user.spec.ts`

#### 2.1. Create Lead with All Required Fields

**File:** `tests/lead-creation/create-lead-required-fields.spec.ts`

**Steps:**
  1. Navigate to Create Lead page using the shortcut or main menu
    - expect: Create Lead form should load
    - expect: Page title should show 'Create Lead | opentaps CRM'
    - expect: Form should display all required fields
  2. Enter 'TechCorp Solutions' in the Company Name field
    - expect: Company name should be entered successfully
  3. Enter 'John' in the First Name field
    - expect: First name should be entered successfully
  4. Enter 'Smith' in the Last Name field
    - expect: Last name should be entered successfully
  5. Click the Create Lead button
    - expect: Lead should be created successfully
    - expect: Success message should be displayed
    - expect: User should be redirected to lead view page
    - expect: New lead should be assigned a unique Lead ID

#### 2.2. Create Lead with All Fields Populated

**File:** `tests/lead-creation/create-lead-all-fields.spec.ts`

**Steps:**
  1. Navigate to Create Lead form
    - expect: Create Lead form should load successfully
  2. Enter comprehensive lead information including Company Name 'Global Tech Industries', First Name 'Sarah', Last Name 'Johnson', Title 'VP Sales', Department 'Sales'
    - expect: All basic fields should accept input
  3. Select 'Cold Call' from Source dropdown and 'Demo Marketing Campaign' from Marketing Campaign dropdown
    - expect: Dropdowns should allow selection
    - expect: Selected values should be displayed
  4. Enter Annual Revenue '5000000', select Industry 'Computer Software', Number of Employees '500'
    - expect: Numeric and text fields should accept appropriate input
  5. Fill in contact information: Country Code '1', Area Code '555', Phone Number '1234567', Email 'sarah.johnson@globaltech.com'
    - expect: Contact fields should accept input in proper format
  6. Fill in address information: Address Line 1 '123 Tech Street', City 'San Francisco', State 'California', Zip '94105', Country 'United States'
    - expect: Address fields should accept input
    - expect: State and Country dropdowns should allow selection
  7. Click Create Lead button
    - expect: Lead should be created with all provided information
    - expect: Success confirmation should be displayed
    - expect: All entered data should be saved and viewable

#### 2.3. Create Lead with Missing Required Fields

**File:** `tests/lead-creation/create-lead-missing-fields.spec.ts`

**Steps:**
  1. Navigate to Create Lead form
    - expect: Create Lead form should load successfully
  2. Leave Company Name field empty
    - expect: Field should remain empty
  3. Enter 'Jane' in First Name and 'Doe' in Last Name fields
    - expect: Names should be entered successfully
  4. Click Create Lead button
    - expect: Validation error should occur
    - expect: Error message should indicate missing Company Name
    - expect: Form should not submit
    - expect: User should remain on form

#### 2.4. Create Lead with Invalid Data Formats

**File:** `tests/lead-creation/create-lead-invalid-data.spec.ts`

**Steps:**
  1. Navigate to Create Lead form
    - expect: Create Lead form should load successfully
  2. Enter valid Company Name 'Test Corp', First Name 'Test', Last Name 'User'
    - expect: Basic fields should be filled
  3. Enter invalid email format 'invalidemail' in Email field
    - expect: Email field should accept the input
  4. Enter non-numeric characters 'abc' in Annual Revenue field
    - expect: Field should either reject input or show validation
  5. Enter invalid phone format '123abc' in Phone Number field
    - expect: Field should accept input or show validation
  6. Click Create Lead button
    - expect: Validation errors should be displayed for invalid formats
    - expect: Form should not submit until data is corrected
    - expect: User should remain on form with error messages

### 3. Lead Search and Management

**Seed:** `tests/seed/authenticated-user-with-leads.spec.ts`

#### 3.1. Search Leads by Name and ID

**File:** `tests/lead-search/search-by-name-id.spec.ts`

**Steps:**
  1. Navigate to Find Leads page
    - expect: Find Leads page should load
    - expect: Search form should be visible
    - expect: 'Name and ID' tab should be selected by default
  2. Enter existing lead's first name 'John' in the First name field
    - expect: First name should be entered successfully
  3. Click Find Leads button
    - expect: Search should execute successfully
    - expect: Results should display leads matching 'John'
    - expect: Lead list should show relevant columns
    - expect: Each result should be clickable
  4. Clear search and enter a specific Lead ID in Lead ID field
    - expect: Previous results should clear
    - expect: Lead ID should be entered
  5. Click Find Leads button
    - expect: Search should return specific lead with matching ID
    - expect: Only one result should be displayed
    - expect: Result should match exact Lead ID

#### 3.2. Search Leads by Phone Number

**File:** `tests/lead-search/search-by-phone.spec.ts`

**Steps:**
  1. Navigate to Find Leads page
    - expect: Find Leads page should load successfully
  2. Click on the 'Phone' tab
    - expect: Phone search tab should become active
    - expect: Phone number search field should be visible
  3. Enter a phone number in the phone search field
    - expect: Phone number should be entered successfully
  4. Click Find Leads button
    - expect: Search should execute
    - expect: Results should display leads with matching phone numbers
    - expect: No results message should show if no matches

#### 3.3. Search Leads by Email

**File:** `tests/lead-search/search-by-email.spec.ts`

**Steps:**
  1. Navigate to Find Leads page
    - expect: Find Leads page should load successfully
  2. Click on the 'Email' tab
    - expect: Email search tab should become active
    - expect: Email search field should be visible
  3. Enter an email address in the email search field
    - expect: Email address should be entered successfully
  4. Click Find Leads button
    - expect: Search should execute
    - expect: Results should display leads with matching email addresses
    - expect: Email information should be visible in results

#### 3.4. Search with No Results

**File:** `tests/lead-search/search-no-results.spec.ts`

**Steps:**
  1. Navigate to Find Leads page
    - expect: Find Leads page should load successfully
  2. Enter a non-existent name 'NonExistentUser' in the First name field
    - expect: Name should be entered successfully
  3. Click Find Leads button
    - expect: Search should execute
    - expect: No results should be displayed
    - expect: Appropriate 'No results found' message should appear

#### 3.5. View My Leads List

**File:** `tests/lead-management/view-my-leads.spec.ts`

**Steps:**
  1. Navigate to My Leads from the shortcuts or main menu
    - expect: My Leads page should load
    - expect: Page title should show 'My Leads | opentaps CRM'
    - expect: Lead list should be displayed with appropriate columns
  2. Verify the lead list displays columns: Lead ID, First name, Last name, Company Name, City, State/Province, Phone Number, E-Mail Address
    - expect: All specified columns should be visible
    - expect: Column headers should be properly labeled
    - expect: Data should be aligned correctly
  3. Click on a lead ID link
    - expect: Should navigate to individual lead view page
    - expect: Lead details should be displayed
    - expect: URL should contain the lead's party ID

### 4. Navigation and User Interface

**Seed:** `tests/seed/authenticated-user.spec.ts`

#### 4.1. Main Navigation Menu Functionality

**File:** `tests/navigation/main-menu-navigation.spec.ts`

**Steps:**
  1. From the CRM dashboard, click on 'Leads' in the main navigation menu
    - expect: Should navigate to Leads section
    - expect: Page title should change to 'My Leads | opentaps CRM'
    - expect: URL should reflect leads path
  2. Click on 'Contacts' in the main navigation menu
    - expect: Should navigate to Contacts section
    - expect: Page title should change appropriately
    - expect: Contacts interface should load
  3. Click on 'My Home' in the main navigation menu
    - expect: Should return to dashboard
    - expect: Dashboard elements should be visible
    - expect: Calendar and activity widgets should load
  4. Test all main navigation items: Accounts, Cases, Activities, Orders
    - expect: Each navigation item should load its respective page
    - expect: No broken links should exist
    - expect: Page titles should update correctly

#### 4.2. Shortcuts Panel Functionality

**File:** `tests/navigation/shortcuts-panel.spec.ts`

**Steps:**
  1. Verify shortcuts panel is visible on dashboard
    - expect: Shortcuts panel should be displayed
    - expect: All shortcut links should be visible
  2. Click 'Create Lead' shortcut
    - expect: Should navigate directly to Create Lead form
    - expect: Form should load completely
  3. Return to dashboard and click 'My Leads' shortcut
    - expect: Should navigate to My Leads page
    - expect: Lead list should be displayed
  4. Return to dashboard and click 'Find Leads' shortcut
    - expect: Should navigate to Find Leads page
    - expect: Search form should be visible

#### 4.3. User Profile and Logout Functionality

**File:** `tests/navigation/profile-logout.spec.ts`

**Steps:**
  1. Verify user profile information is displayed in header
    - expect: Username 'democsr2' should be visible
    - expect: Profile link should be present
    - expect: Logout link should be visible
  2. Click on Profile link
    - expect: Should navigate to user profile page
    - expect: Profile information should be displayed
  3. Return to dashboard and click Logout link
    - expect: User should be logged out
    - expect: Should return to login page
    - expect: Session should be terminated

#### 4.4. Last Viewed Leads Tracking

**File:** `tests/navigation/last-viewed-tracking.spec.ts`

**Steps:**
  1. View several different leads by clicking on them from lead lists
    - expect: Each lead should open successfully
    - expect: Lead details should be displayed
  2. Return to dashboard and check 'Last Viewed' section
    - expect: Recently viewed leads should be listed
    - expect: Links should be clickable
    - expect: Order should reflect most recent to oldest
  3. Click on a lead from the Last Viewed section
    - expect: Should navigate directly to that lead's view page
    - expect: Lead information should display correctly

### 5. Form Validation and Error Handling

**Seed:** `tests/seed/authenticated-user.spec.ts`

#### 5.1. Create Lead Form Field Validation

**File:** `tests/validation/create-lead-field-validation.spec.ts`

**Steps:**
  1. Navigate to Create Lead form
    - expect: Create Lead form should load successfully
  2. Test maximum character limits for text fields (Company Name, First Name, Last Name, Description)
    - expect: Fields should enforce character limits
    - expect: Visual feedback should indicate when limits are reached
    - expect: Form should handle long text appropriately
  3. Test dropdown field selections and ensure all options are selectable
    - expect: All dropdown options should be functional
    - expect: Selected values should be retained
    - expect: Default values should be appropriate
  4. Test date picker functionality for Birth Date field
    - expect: Calendar widget should open when clicked
    - expect: Date selection should work properly
    - expect: Invalid dates should be handled gracefully

#### 5.2. Search Form Validation

**File:** `tests/validation/search-form-validation.spec.ts`

**Steps:**
  1. Navigate to Find Leads page
    - expect: Find Leads page should load successfully
  2. Test search with empty fields
    - expect: System should handle empty search appropriately
    - expect: Should either show all results or request search criteria
  3. Test search with special characters and SQL injection attempts
    - expect: System should sanitize input properly
    - expect: No errors should occur
    - expect: Security should not be compromised
  4. Test search functionality across all tabs (Name and ID, Phone, Email, Advanced)
    - expect: All search tabs should function correctly
    - expect: Appropriate results should be returned
    - expect: No tab should cause errors

#### 5.3. Network and Session Error Handling

**File:** `tests/validation/error-handling.spec.ts`

**Steps:**
  1. Simulate network timeout during form submission
    - expect: System should handle timeout gracefully
    - expect: User should receive appropriate error message
    - expect: Data should not be lost
  2. Test session expiration scenarios
    - expect: User should be redirected to login when session expires
    - expect: Appropriate message should be displayed
    - expect: Security should be maintained
  3. Test browser back button functionality during form submission
    - expect: System should handle browser navigation appropriately
    - expect: Data integrity should be maintained
    - expect: No errors should occur
