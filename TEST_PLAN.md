# Test Plan — Automation Exercise (https://automationexercise.com)

**Document Type:** Manual Test Plan  
**Application Under Test:** Automation Exercise  
**Base URL:** https://automationexercise.com  
**Total Test Cases:** 15  
**Coverage Areas:** User Registration & Login, Product Search & Category Filtering, Shopping Cart, Checkout Flow, REST API Validation

---

## Test Case ID Convention
| Prefix | Area |
|--------|------|
| REG-01 to REG-04 | User Registration & Login |
| SRH-01 to SRH-03 | Product Search & Category Filtering |
| CART-01 to CART-03 | Shopping Cart |
| CHK-01 to CHK-02 | Checkout Flow |
| API-01 to API-03 | REST API Validation |

---

## 1. User Registration & Login

### REG-01: User Registration with Valid Details
**ID:** REG-01  
**Title:** Register a new user account with valid details  
**Preconditions:**
- User is on the Automation Exercise homepage.
- No existing account with the test email address.

**Steps:**
1. Click on "Signup / Login" in the top navigation bar.
2. Under "New User Signup!", enter a unique name in the "Name" field.
3. Enter a unique email address in the "Email" field.
4. Click the "Signup" button.
5. On the "Enter Account Information" page, select a title (Mr/Mrs/Miss).
6. Enter password, date of birth (day, month, year), first name, last name, company, address lines, country, state, city, zipcode, and mobile number.
7. Click the "Create Account" button.

**Expected Result:**
- Account is created successfully.
- A confirmation message "Account Created!" is displayed.
- User is automatically logged in and redirected to the homepage.
- The top navigation bar displays "Logged in as [username]".

---

### REG-02: User Registration with Existing Email
**ID:** REG-02  
**Title:** Attempt to register with an already registered email address  
**Preconditions:**
- A registered email address already exists in the system.
- User is on the Signup / Login page.

**Steps:**
1. Under "New User Signup!", enter any name in the "Name" field.
2. Enter an email address that is already registered.
3. Click the "Signup" button.

**Expected Result:**
- An error message is displayed: "Email Address already exist!".
- No new account is created.
- User remains on the Signup page.

---

### REG-03: Login with Valid Credentials
**ID:** REG-03  
**Title:** Log in with valid username and password  
**Preconditions:**
- A registered user account exists (email and password known).
- User is on the Automation Exercise homepage.

**Steps:**
1. Click on "Signup / Login" in the top navigation bar.
2. Under "Login to your account", enter the registered email address in the "Email" field.
3. Enter the correct password in the "Password" field.
4. Click the "Login" button.

**Expected Result:**
- User is successfully logged in.
- The top navigation bar displays "Logged in as [username]".
- The "Signup / Login" link is replaced or updated to reflect the logged-in state.
- User is redirected to the homepage.

---

### REG-04: Login with Invalid Credentials
**ID:** REG-04  
**Title:** Log in with invalid email or password  
**Preconditions:**
- User is on the Signup / Login page.

**Steps:**
1. Under "Login to your account", enter an unregistered or incorrect email address.
2. Enter an incorrect password.
3. Click the "Login" button.

**Expected Result:**
- An error message is displayed: "Your email or password is incorrect!".
- User is not logged in.
- User remains on the Signup / Login page.


## 2. Product Search & Category Filtering

### SRH-01: Search for a Product Using Search Bar
**ID:** SRH-01  
**Title:** Search for a product by keyword  
**Preconditions:**
- User is on the Products page.
- At least one product matching the search term exists.

**Steps:**
1. On the Products page, locate the search input field (typically at the top of the product list).
2. Type a product keyword (e.g., "tops", "dress", "jeans").
3. Click the search button or press Enter.

**Expected Result:**
- The page displays only products matching the search keyword.
- Product cards show the product name, price, and "Add to cart" button.
- If no match is found, an appropriate "No products found" message is displayed.

---

### SRH-02: Filter Products by Category
**ID:** SRH-02  
**Title:** Filter products by selecting a category from the left sidebar  
**Preconditions:**
- User is on the Products page.
- Category list is visible in the left sidebar (Women, Men, Kids with subcategories).

**Steps:**
1. On the left sidebar, under "Category", click on a main category (e.g., "Women").
2. Click on a subcategory (e.g., "Dress", "Tops", or "Saree").

**Expected Result:**
- The product list updates to show only products belonging to the selected subcategory.
- The page header or breadcrumb indicates the selected category.
- Product cards display relevant items only for that category.

---

### SRH-03: Filter Products by Brand
**ID:** SRH-03  
**Title:** Filter products by selecting a brand from the left sidebar  
**Preconditions:**
- User is on the Products page.
- Brand list is visible in the left sidebar (Polo, H&M, Madame, etc.).

**Steps:**
1. On the left sidebar, under "Brands", click on a brand name (e.g., "Polo", "H&M", "Madame").

**Expected Result:**
- The product list updates to show only products from the selected brand.
- Product cards display items matching the selected brand filter.

## 3. Shopping Cart

### CART-01: Add Multiple Items to Cart
**ID:** CART-01  
**Title:** Add multiple different products to the shopping cart  
**Preconditions:**
- User is on the Products page.
- Shopping cart is empty.

**Steps:**
1. On the Products page, click "Add to cart" for the first product.
2. In the confirmation popup/modal, click "View Cart" or "Continue Shopping".
3. If "Continue Shopping", return to the Products page.
4. Click "Add to cart" for a second product.
5. Click "View Cart" to open the shopping cart page.

**Expected Result:**
- Both products are listed in the shopping cart.
- Each cart line item shows the product name, unit price, quantity, and subtotal.
- The cart page loads without errors.

---

### CART-02: Update Product Quantity in Cart
**ID:** CART-02  
**Title:** Change the quantity of an item in the shopping cart  
**Preconditions:**
- At least one product is already in the shopping cart.
- User is on the "View Cart" / Shopping Cart page.

**Steps:**
1. Locate the product row in the cart table.
2. Find the quantity input field (or up/down arrows) for that product.
3. Change the quantity to a different number (e.g., from 1 to 2 or from 2 to 3).
4. Click the update/refresh button associated with that row (or the quantity change auto-applies).

**Expected Result:**
- The quantity for that product is updated to the new value.
- The subtotal for that line item recalculates (unit price × new quantity).
- The grand total at the bottom of the cart updates to reflect the new quantity.

---

### CART-03: Verify Total Price Calculation in Cart
**ID:** CART-03  
**Title:** Verify grand total equals sum of all line item subtotals  
**Preconditions:**
- At least two products are in the shopping cart.
- User is on the "View Cart" / Shopping Cart page.

**Steps:**
1. Note the unit price and quantity for each product in the cart.
2. Calculate the expected subtotal for each line item (price × quantity).
3. Sum all line item subtotals to compute the expected grand total.
4. Observe the displayed grand total on the cart page.

**Expected Result:**
- The displayed grand total matches the manually calculated sum of all line item subtotals.
- The total price is shown in the correct currency format (Rs.).
- No discrepancy exists between individual subtotals and the grand total.


## 4. Checkout Flow

### CHK-01: Proceed to Checkout with Items in Cart
**ID:** CHK-01  
**Title:** Initiate checkout from a non-empty shopping cart  
**Preconditions:**
- At least one product is in the shopping cart.
- User is logged in (recommended) or on the cart page.

**Steps:**
1. On the "View Cart" page, confirm that cart items are displayed.
2. Click the "Proceed To Checkout" or similar checkout button.
3. Review the delivery address and billing address sections.
4. Review the order summary (items, quantities, total).
5. Enter payment details (name on card, card number, expiry, CVV) if required.
6. Click "Place Order" or "Confirm Purchase".

**Expected Result:**
- The checkout page loads with address and payment forms.
- Order summary reflects the cart contents and grand total.
- Upon successful payment, an "Order Placed!" or "Order Confirmed" message is displayed.
- Order reference number is shown.
- User is redirected to an order confirmation / success page.
- Cart is emptied after order placement.

---

### CHK-02: Checkout with Empty Cart
**ID:** CHK-02  
**Title:** Attempt to proceed to checkout with an empty shopping cart  
**Preconditions:**
- Shopping cart is empty.
- User is on the homepage or cart page.

**Steps:**
1. Click on "Cart" in the top navigation bar.
2. Confirm the cart displays "Cart is empty!" or similar message.
3. Look for and attempt to click a "Proceed To Checkout" button (if present).

**Expected Result:**
- If a checkout button exists, clicking it shows an error message indicating the cart is empty and checkout cannot proceed.
- Alternatively, no checkout button is displayed when the cart is empty.
- User remains on the cart page or is redirected to the products page to shop.

## 5. REST API Validation

### API-01: GET /api/productsList Returns Valid Product List
**ID:** API-01  
**Title:** Validate GET /api/productsList returns 200 and product JSON  
**Preconditions:**
- API client (Postman, curl, Playwright request, or browser) is available.
- Network access to https://automationexercise.com/api/productsList is available.

**Steps:**
1. Send a GET request to https://automationexercise.com/api/productsList.
2. Capture the HTTP status code.
3. Capture the response body and parse as JSON.
4. Verify the JSON contains a list of products with expected fields (id, name, price, etc.).

**Expected Result:**
- HTTP status code is 200 OK.
- Response Content-Type is application/json.
- Response body is a valid JSON array/object containing product data.
- Product list is non-empty and contains expected product fields.

---

### API-02: POST /api/verifyLogin with Valid Credentials
**ID:** API-02  
**Title:** Validate POST /api/verifyLogin with valid email and password  
**Preconditions:**
- A registered user email and password are known.
- API client is available.

**Steps:**
1. Send a POST request to https://automationexercise.com/api/verifyLogin.
2. Include request parameters: email (valid registered email), password (correct password).
3. Capture the HTTP status code and response message.

**Expected Result:**
- HTTP status code is 200 OK.
- Response message is "User exists!".
- Response indicates successful login verification.

---

### API-03: POST /api/verifyLogin with Invalid Credentials
**ID:** API-03  
**Title:** Validate POST /api/verifyLogin with invalid email or password  
**Preconditions:**
- API client is available.

**Steps:**
1. Send a POST request to https://automationexercise.com/api/verifyLogin.
2. Include request parameters: email (invalid/unregistered email), password (invalid password).
3. Capture the HTTP status code and response message.

**Expected Result:**
- HTTP status code is 404 Not Found.
- Response message is "User not found!".
- Response indicates login verification failed due to invalid credentials.

---

## Traceability Matrix

| Area | Test Case IDs | Coverage |
|------|--------------|----------|
| User Registration & Login | REG-01, REG-02, REG-03, REG-04 | Registration, valid/invalid login |
| Product Search & Category Filtering | SRH-01, SRH-02, SRH-03 | Search bar, category filter, brand filter |
| Shopping Cart | CART-01, CART-02, CART-03 | Add items, update quantity, total calculation |
| Checkout Flow | CHK-01, CHK-02 | Checkout with items, empty cart checkout |
| REST API Validation | API-01, API-02, API-03 | /api/productsList, /api/verifyLogin valid/invalid |

---

**End of Test Plan**

- No products from other brands are displayed.
