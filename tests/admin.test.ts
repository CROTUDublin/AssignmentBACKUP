import { test, expect } from '@jest/globals';

test('admin page loads and shows the brand counts', async () => {
  const response = await fetch('http://localhost:3000/admin');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch('Dell: 4');
  expect(html).toMatch('Lenovo: 4');
  expect(html).toMatch('Acer: 2');
});