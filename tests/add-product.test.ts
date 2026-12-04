//Strcuture from lab, ideas defined by model
//Check form fields,ields, adding a laptop, and a range of different inputs

import { test, expect } from '@jest/globals';

test('add page loads with all the fields', async () => {
  const response = await fetch('http://localhost:3000/products/add');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch('name="brand"');
  expect(html).toMatch('name="model"');
  expect(html).toMatch('name="price"');
  expect(html).toMatch('name="description"');
  expect(html).toMatch('name="image"');
  expect(html).toMatch('Add product');
});

test('a laptop can be added and is then in the database', async () => {
  const added = await fetch('http://localhost:3000/api/addProduct?brand=Acer&model=Test&price=100&description=Test');
  expect(added.status).toBe(201);
  const laptop = await added.json();

  const saved = await (await fetch(`http://localhost:3000/api/getProduct?id=${laptop.id}`)).json();
  expect(saved.model).toBe('Test');

  // Remove the test laptop
  await fetch(`http://localhost:3000/api/deleteProduct?id=${laptop.id}`);
});

// name of the test, model, price, expected status
const inputs = [
  ['long text', 'x'.repeat(500), '100', 201],
  ['short text', 'X', '100', 201],
  ['numbers as text', '12345', '100', 201],
  ['wildcards', '*%?', '100', 201],
  ['strange characters', '<script>💻&=', '100', 201],
  ['decimal price', 'Test', '499.99', 201],
  ['empty model', '', '100', 400],
  ['price of only spaces', 'Test', '   ', 400],
  ['letters as price', 'Test', 'abc', 400],
  ['price with a € symbol', 'Test', '€500', 400],
] as const;

test.each(inputs)('input: %s', async (name, model, price, expected) => {
  const params = new URLSearchParams({ brand: 'Acer', model, price, description: 'Test' });
  const response = await fetch(`http://localhost:3000/api/addProduct?${params}`);
  expect(response.status).toBe(expected);

  // Accepted laptops are stored exactly as typed, then removed
  if (response.status === 201) {
    const laptop = await response.json();
    expect(laptop.model).toBe(model);
    await fetch(`http://localhost:3000/api/deleteProduct?id=${laptop.id}`);
  }
});