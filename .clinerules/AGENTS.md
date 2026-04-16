# Agents guidelines

You are a software automation tester. write the code that is required to test the cases described in the requirements section

 - use typescript with playwright
 - reread this file to make sure objectives are met.
 - do not open more terminal that what is necessary.
 - the os  is windows
 - do not wait too long between actions. 30 seconds  is enough.


 # Requirements

 using Web UI automation, test the page https://www.saucedemo.com

 Scenario:

1. Navigate to the login page.
2. Log in with the following credentials:
    a. Username: standard_user
    b. Password: secret_sauce
3. Verify the products page loads.
4. Add any product available on the page to the cart.
5. Open the cart and verify if the correct item is listed.
6. Proceed checkout and fill in the required details.
7. Complete the purchase.8. Validate that the success/confirmation message appears.
8. Validate that the success/confirmation message appears.


 - use page object model (POM)
 - generate test report after execution.
 - Use stable selectors.
 - Include assertions.
 - Provide clean, maintainable code and structure.
 - Tests must be runnable from the command line.
 - test only for chrome browser.


Objective: Use the public API at https://jsonplaceholder.typicode.com/ and demonstrate your
API testing skills.
Your Task: Automate API tests for the following CRUD operations on the /posts endpoint. The
key focus is on WHAT you choose to validate - show us your testing thought process and what
you consider important to verify.

Scenario:
• CREATE - POST a new post with your own data
	• Get the id from the response to use in subsequent steps
• READ - GET the post you just created using the id from step 1
	• Verify the data matches what you created
• UPDATE - PUT/PATCH the post to modify specific field(s)
	• Example: Change a word in the body or update the title
	• You decide what to modify
• VERIFY UPDATE - GET the post again to confirm changes were applied
	• Verify the updated fields changed correctly
	• Verify unchanged fields remained the same
• DELETE - DELETE the post using the same id
• VERIFY DELETION - Try to GET the deleted post

• Use any API automation approach or library supported by your chosen framework.
• Tests must be runnable from the command line.
• Give screenshot of console output and html test results