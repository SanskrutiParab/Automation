# Automation Exercise Comprehensive E-Commerce Test Plan

## Application Overview

Inspected the live Automation Exercise application and existing TypeScript project coverage. Existing implemented coverage includes one signup flow, account-information creation and navigation, login, product search/category/detail/add-to-cart, Babyhug brand filtering, and guest checkout entry from an empty cart. The plan below extends these with positive, negative, and end-to-end scenarios across the requested modules.

## Test Scenarios

### 1. 1. Signup and Account Information

**Seed:** `tests/signup.spec.ts`

#### 1.1. TC-SIGNUP-001 [P0] Complete valid signup

**File:** `tests/signup.spec.ts`

**Steps:**
  1. Preconditions: fresh browser, /login accessible. Test data: unique name/email, Password=Test@123, valid DOB/address/mobile.
    - expect: Account information form opens
  2. Enter name and unique email, click Signup.
    - expect: Registration form is displayed
  3. Complete all required account/address fields and click Create Account.
    - expect: Account Created! is displayed
  4. Click Continue.
    - expect: Logged in as <name> is displayed

#### 1.2. TC-SIGNUP-002 [P1] Reject duplicate email

**File:** `tests/signup.spec.ts`

**Steps:**
  1. Preconditions: account already exists. Test data: existing email.
    - expect: Submission is rejected
  2. Enter an existing name/email and click Signup.
    - expect: Email Address already exist! is displayed

#### 1.3. TC-SIGNUP-003 [P1] Reject invalid email format

**File:** `tests/signup.spec.ts`

**Steps:**
  1. Preconditions: /login fresh state. Test data: Name=Invalid Email, Email=invalid-address.
    - expect: Account form does not open
  2. Enter invalid email and click Signup.
    - expect: Browser/application email validation appears

#### 1.4. TC-SIGNUP-004 [P1] Enforce required account fields

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: valid name/email opened account form. Test data: password/address/mobile blank.
    - expect: No account is created
  2. Leave required fields blank and click Create Account.
    - expect: Required-field validation is shown

#### 1.5. TC-SIGNUP-005 [P2] Interrupted signup state

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: account form open and partly completed.
    - expect: No account is prematurely created
  2. Navigate back and reload /login.
    - expect: Safe fresh or preserved state is shown; no duplicate account is created

### 2. 2. Login and Logout

**Seed:** `tests/login.spec.ts`

#### 2.1. TC-LOGIN-001 [P0] Valid login

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: registered account. Test data: valid email/password.
    - expect: Login succeeds
  2. Open /login, submit credentials.
    - expect: Logged in as <name> and Logout are visible

#### 2.2. TC-LOGIN-002 [P1] Invalid password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: registered account. Test data: valid email, wrong password.
    - expect: Login is rejected
  2. Submit credentials.
    - expect: Your email or password is incorrect! is displayed

#### 2.3. TC-LOGIN-003 [P1] Unregistered email

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: /login open. Test data: unknown.timestamp@example.com.
    - expect: Login is rejected
  2. Submit unknown email/password.
    - expect: Incorrect credentials message appears

#### 2.4. TC-LOGIN-004 [P1] Blank login fields

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: /login open. Test data: email/password blank.
    - expect: Submission is blocked
  2. Click Login.
    - expect: Required-field validation is displayed

#### 2.5. TC-LOGOUT-001 [P0] Logout user

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: authenticated user.
    - expect: Logout succeeds
  2. Click Logout.
    - expect: Signup/Login link returns and Logged in as disappears

#### 2.6. TC-SESSION-001 [P1] Guest checkout gate

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: logged out with cart item.
    - expect: Checkout requires login/register
  2. Click Proceed To Checkout.
    - expect: Register / Login modal or prompt is shown

### 3. 3. Products and Product Search

**Seed:** `tests/product.spec.ts`

#### 3.1. TC-PRODUCT-001 [P0] Search existing product

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: saree.
    - expect: Matching products are returned
  2. Enter saree and click search.
    - expect: Searched Products and relevant cards are visible

#### 3.2. TC-PRODUCT-002 [P1] Search nonexistent product

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: zzzz-no-such-product.
    - expect: No unrelated product is shown
  2. Submit search.
    - expect: No matching products/no-results state is displayed

#### 3.3. TC-PRODUCT-003 [P1] Empty search

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: blank.
    - expect: Invalid search has no inconsistent result
  2. Submit blank search.
    - expect: Catalog remains or validation prevents submission

#### 3.4. TC-PRODUCT-004 [P1] Case-insensitive search

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: SAREE and saree.
    - expect: Result sets match
  2. Run both searches.
    - expect: Same relevant products are returned

#### 3.5. TC-PRODUCT-005 [P1] Whitespace-padded search

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: '  saree  '.
    - expect: Search treats whitespace safely
  2. Submit padded term.
    - expect: Saree matches are returned

### 4. 4. Categories and Brands

**Seed:** `tests/brands.spec.ts`

#### 4.1. TC-CAT-001 [P0] Women category filter

**File:** `tests/brands.spec.ts`

**Steps:**
  1. Preconditions: /products open.
    - expect: Category expands
  2. Expand Women and select Dress or Saree.
    - expect: Relevant category products are shown

#### 4.2. TC-CAT-002 [P1] Men category filter

**File:** `tests/brands.spec.ts`

**Steps:**
  1. Preconditions: /products open.
    - expect: Category is filterable
  2. Expand Men and select Tshirts.
    - expect: Men/Tshirts result set is displayed

#### 4.3. TC-CAT-003 [P1] Kids category filter

**File:** `tests/brands.spec.ts`

**Steps:**
  1. Preconditions: /products open.
    - expect: Category is filterable
  2. Expand Kids and select a subcategory.
    - expect: Only selected Kids products appear

#### 4.4. TC-BRAND-001 [P0] Babyhug brand filter

**File:** `tests/brands.spec.ts`

**Steps:**
  1. Preconditions: /products open.
    - expect: Babyhug filter works
  2. Click Babyhug.
    - expect: Brand - Babyhug Products and matching cards are shown

#### 4.5. TC-BRAND-002 [P1] Switch brands

**File:** `tests/brands.spec.ts`

**Steps:**
  1. Preconditions: /products open. Test data: Babyhug, H&M.
    - expect: Filters replace previous results
  2. Open Babyhug then H&M.
    - expect: Only H&M products appear after final selection

### 5. 5. Product Details

**Seed:** `tests/product.spec.ts`

#### 5.1. TC-DETAIL-001 [P0] Verify product detail

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: catalog loaded.
    - expect: Selected product detail opens
  2. Click View Product.
    - expect: Name, category, price, availability, condition, brand and quantity are shown

#### 5.2. TC-DETAIL-002 [P0] Add specified quantity

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: detail page open. Test data: quantity=4.
    - expect: Four units are added
  2. Set quantity to 4 and add.
    - expect: Success modal appears and cart has quantity 4

#### 5.3. TC-DETAIL-003 [P1] Invalid quantity

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: detail page open. Test data: 0, negative, nonnumeric.
    - expect: Invalid quantity is blocked
  2. Enter invalid values and add.
    - expect: Validation appears or quantity is normalized safely

#### 5.4. TC-DETAIL-004 [P1] Continue shopping

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions: add-to-cart success modal open.
    - expect: User may remain shopping
  2. Click Continue Shopping.
    - expect: Modal closes and page remains usable

### 6. 6. Add to Cart

**Seed:** `tests/add to cart.spec.ts`

#### 6.1. TC-CART-ADD-001 [P0] Add catalog product

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: empty cart.
    - expect: Cart line is created
  2. Click Add to cart on a product.
    - expect: Your product has been added to cart is shown

#### 6.2. TC-CART-ADD-002 [P1] Continue shopping after add

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: success modal open.
    - expect: Shopping can continue
  2. Click Continue Shopping.
    - expect: Modal closes and catalog/detail remains active

#### 6.3. TC-CART-ADD-003 [P1] Add same product twice

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: empty cart. Test data: Blue Top.
    - expect: Quantity increments
  2. Add Blue Top twice.
    - expect: Cart has one Blue Top row with quantity 2

#### 6.4. TC-CART-ADD-004 [P1] Add different products

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: empty cart.
    - expect: Separate lines are created
  2. Add two distinct products.
    - expect: Both product names/prices appear in cart

#### 6.5. TC-CART-ADD-005 [P1] Guest checkout prompt

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: guest, logged out, cart populated.
    - expect: Checkout is gated
  2. Open cart and proceed.
    - expect: Register / Login prompt appears

### 7. 7. Update and Remove Cart Items

**Seed:** `tests/add to cart.spec.ts`

#### 7.1. TC-CART-UPD-001 [P1] Increase quantity

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: cart item exists. Test data: quantity=3.
    - expect: Quantity and totals update
  2. Set quantity to 3.
    - expect: Cart line quantity and total equal 3 units

#### 7.2. TC-CART-RMV-001 [P0] Remove selected item

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: cart contains item.
    - expect: Selected item is removed
  2. Click delete for the item.
    - expect: Row disappears and totals recalculate

#### 7.3. TC-CART-RMV-002 [P0] Remove last item

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: exactly one item.
    - expect: Empty-cart state appears
  2. Delete item.
    - expect: Cart is empty! and link to buy products is shown

#### 7.4. TC-CART-RMV-003 [P1] Remove one of multiple

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: two or more items.
    - expect: Only selected item changes
  2. Delete one row.
    - expect: Remaining rows are unchanged and totals recalculate

#### 7.5. TC-CART-PERSIST-001 [P1] Cart survives navigation

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: cart item exists.
    - expect: Cart content persists
  2. Navigate Products then return to Cart.
    - expect: Item and quantity remain

### 8. 8. Checkout and Payment

**Seed:** `tests/accountinfo.spec.ts`

#### 8.1. TC-CHECKOUT-001 [P0] Guest checkout prompts login

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: logged-out guest and cart item.
    - expect: No anonymous order is placed
  2. Proceed to checkout.
    - expect: Register / Login is required

#### 8.2. TC-CHECKOUT-002 [P0] Authenticated checkout review

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: authenticated user, cart item.
    - expect: Checkout review loads
  2. Proceed to checkout.
    - expect: Address, ordered products, quantity and total are displayed

#### 8.3. TC-CHECKOUT-003 [P1] Add order comment

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: checkout review open. Test data: valid comment.
    - expect: Comment is accepted
  2. Enter comment and Place Order.
    - expect: Payment page opens

#### 8.4. TC-PAYMENT-001 [P0] Valid payment

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: payment page. Test data: name=Parth Patel, card=4242 4242 4242 4242, CVC=123, expiry=12/2030.
    - expect: Payment succeeds
  2. Enter details and confirm.
    - expect: Order confirmation is displayed

#### 8.5. TC-PAYMENT-002 [P1] Invalid card number

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: payment page. Test data: 0000 0000 0000 0000.
    - expect: Payment is rejected
  2. Submit invalid card.
    - expect: Error/validation appears and order is not placed

#### 8.6. TC-PAYMENT-003 [P1] Blank payment fields

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: payment page. Test data: all fields blank.
    - expect: No order is placed
  2. Submit blank form.
    - expect: Required-field validation appears

#### 8.7. TC-PAYMENT-004 [P2] Expired card

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: payment page. Test data: expiry=01/2020.
    - expect: Payment is rejected
  2. Submit expired card.
    - expect: Error/validation appears

### 9. 9. Order Confirmation

**Seed:** `tests/accountinfo.spec.ts`

#### 9.1. TC-ORDER-001 [P0] Confirm successful order

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: valid checkout/payment completed.
    - expect: Confirmation success is shown
  2. Review page.
    - expect: Congratulations/Order Placed text is visible

#### 9.2. TC-ORDER-002 [P1] Download invoice

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: confirmation page open.
    - expect: Invoice is downloadable
  2. Click Download Invoice.
    - expect: A non-empty invoice file downloads

#### 9.3. TC-ORDER-003 [P1] Continue after order

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: confirmation page open.
    - expect: Store is reachable and cart is cleared
  2. Click Continue.
    - expect: Home page opens and purchased items are absent from cart

### 10. 10. Contact Us

**Seed:** `tests/seed.spec.ts`

#### 10.1. TC-CONTACT-001 [P0] Valid contact submission

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: /contact_us open. Test data: QA Tester, qa@example.com, subject, message.
    - expect: Submission succeeds
  2. Complete fields and click Submit.
    - expect: Success! Your details have been submitted successfully. is shown

#### 10.2. TC-CONTACT-002 [P1] Contact submission with attachment

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: valid fields plus small text file.
    - expect: Attachment submit succeeds
  2. Choose file and submit.
    - expect: Success message is displayed

#### 10.3. TC-CONTACT-003 [P1] Blank contact fields

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: /contact_us open. Test data: fields blank.
    - expect: Submission blocked
  2. Click Submit.
    - expect: Required-field validation is shown

#### 10.4. TC-CONTACT-004 [P1] Invalid contact email

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: /contact_us open. Test data: Email=not-an-email.
    - expect: Submission blocked
  2. Submit form.
    - expect: Email format validation appears

#### 10.5. TC-CONTACT-005 [P1] Return home after submission

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: submission succeeded.
    - expect: Home navigation works
  2. Click Home.
    - expect: Home page is displayed

### 11. 11. Subscription

**Seed:** `tests/seed.spec.ts`

#### 11.1. TC-SUB-001 [P0] Valid home subscription

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: home page fresh. Test data: unique valid email.
    - expect: Subscription succeeds
  2. Enter email and submit.
    - expect: You have been successfully subscribed! is shown

#### 11.2. TC-SUB-002 [P1] Valid cart subscription

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: /view_cart open. Test data: valid unique email.
    - expect: Subscription succeeds
  2. Submit footer subscription.
    - expect: Success message is shown

#### 11.3. TC-SUB-003 [P1] Invalid subscription email

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: home page open. Test data: invalid-address.
    - expect: Subscription rejected
  2. Submit invalid email.
    - expect: Email validation appears

#### 11.4. TC-SUB-004 [P1] Blank subscription email

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Preconditions: home page open. Test data: email blank.
    - expect: Submission blocked
  2. Submit subscription.
    - expect: Required-field validation appears

### 12. 12. End-to-End Journeys

**Seed:** `tests/product.spec.ts`

#### 12.1. TC-E2E-001 [P0] Guest to registered checkout

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: fresh browser. Test data: unique account, valid product/card.
    - expect: Guest registers and completes order
  2. Search, view/add product, proceed, register, checkout, pay, confirm.
    - expect: Confirmation is shown and cart clears

#### 12.2. TC-E2E-002 [P0] Existing account purchase

**File:** `tests/accountinfo.spec.ts`

**Steps:**
  1. Preconditions: registered account and empty cart.
    - expect: Purchase completes
  2. Login, browse category/brand, add, update quantity, checkout, pay, confirm.
    - expect: Correct quantity/total order is placed

#### 12.3. TC-E2E-003 [P1] Abandoned cart resumed

**File:** `tests/add to cart.spec.ts`

**Steps:**
  1. Preconditions: fresh session.
    - expect: Cart remains usable
  2. Add, navigate, return, remove/re-add, proceed.
    - expect: Final cart set is correct

#### 12.4. TC-E2E-004 [P1] Logout then checkout

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions: registered account.
    - expect: Login gate appears after logout
  2. Login, add product, logout, open cart/proceed.
    - expect: Register / Login is required

#### 12.5. TC-E2E-005 [P2] Responsive smoke

**File:** `tests/example.spec.ts`

**Steps:**
  1. Preconditions: desktop/mobile viewports.
    - expect: Core flows remain usable
  2. Smoke home, products, detail, cart, login, contact and subscription.
    - expect: No hidden controls or layout overlap
