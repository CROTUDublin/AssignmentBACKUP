Test Plan

The tests use Jest, set up as in the Generating Unit Tests lab. Each test calls the running app on localhost:3000 with fetch() and checks the status code and the text on the page. An AI model (Claude) was used to get ideas for the tests and inputs to try. Tests that add or change a laptop undo it at the end. PocketBase and the app must be running first.

What each test file checks:

home.test.ts: the home page loads and shows its title and welcome card.
products.test.ts: the products page loads and lists every laptop.
single-product.test.ts: a laptop's page loads with its details, and an unknown laptop gives a 404.
add-product.test.ts: the add page loads with all its fields, a laptop can be added, and it then exists in the database.
edit-product.test.ts: the edit page loads with the laptop's details, a change can be saved, and a bad price is rejected.
admin.test.ts: the admin page loads and shows the correct count for each brand
api.test.ts: the API routes return the right results and reject missing or unknown ids.

Inputs tried on the add product page:

Accepted: long text, short text, numbers as text, wildcards (*%?), strange characters (script tags, emoji), decimal prices.
Rejected: empty fields, a price of only spaces, letters as a price, a price with a € symbol.

To run: npm test