//Tests, achieved with the help of a model. 
//Using the generating test unit lab strcuture for all
//Check the page loads and shows its key content, 404 for laptops that dont exist
import { test, expect } from '@jest/globals';

test('home page loads with its title and welcome card', async () => {
  const response = await fetch('http://localhost:3000/');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch('Home');
  expect(html).toMatch('Welcome');
});