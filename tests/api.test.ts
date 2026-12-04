//Lab strcuture, idea from model
//Check each route works, saves and rejects missing or unknown ids
import { test, expect } from '@jest/globals';

test('getProducts returns all 10 laptops', async () => {
  const response = await fetch('http://localhost:3000/api/getProducts');
  const products = await response.json();

  expect(response.status).toBe(200);
  expect(products.length).toBe(10);
});

test('updateProduct saves a change, then it is put back', async () => {
  const products = await (await fetch('http://localhost:3000/api/getProducts')).json();
  const laptop = products[0];

  const changed = new URLSearchParams({ ...laptop, price: String(laptop.price + 1) });
  const response = await fetch(`http://localhost:3000/api/updateProduct?${changed}`);
  expect(response.status).toBe(200);
  expect((await response.json()).price).toBe(laptop.price + 1);

  // Put the original price back
  await fetch(`http://localhost:3000/api/updateProduct?${new URLSearchParams(laptop)}`);
});

test('updateProduct rejects a bad price', async () => {
  const products = await (await fetch('http://localhost:3000/api/getProducts')).json();
  const bad = new URLSearchParams({ ...products[0], price: 'abc' });

  const response = await fetch(`http://localhost:3000/api/updateProduct?${bad}`);
  expect(response.status).toBe(400);
});

test('routes reject a missing id', async () => {
  expect((await fetch('http://localhost:3000/api/getProduct')).status).toBe(400);
  expect((await fetch('http://localhost:3000/api/updateProduct')).status).toBe(400);
  expect((await fetch('http://localhost:3000/api/deleteProduct')).status).toBe(400);
});

test('deleting a laptop that does not exist fails safely', async () => {
  const response = await fetch('http://localhost:3000/api/deleteProduct?id=doesnotexist123');

  expect(response.status).toBe(500);
});