import { test, expect } from '@playwright/test';

let userid;


test("Get users", async ({ request }) => {
  const response = await request.get("http://localhost:3000/Students/5fad");
  console.log(await response.json());
  expect(response.status()).toBe(200);
});


test("Create user", async ({ request }) => {
  const response = await request.post("http://localhost:3000/Students", {
    data: {
      name: "Playwright",
      Job: "Amazon"
    },
    headers: {
      Accept: "application/json"
    }
  });

  const res = await response.json();
  console.log(res);
  expect(response.status()).toBe(201);

  userid = res.id; 
});


test("Update user", async ({ request }) => {
  const response = await request.put(`http://localhost:3000/Students/${userid}`, {
    data: {
      name: "UpdatedName",
      Job: "Automation Engineer"
    },
    headers: {
      Accept: "application/json"
    }
  });

  console.log(await response.text()); 
  expect(response.status()).toBe(200);
});

test("Delete user", async ({ request }) => {
  const response = await request.delete(`http://localhost:3000/Students/${userid}`);
  console.log(await response.text()); // see what API returns
  expect([200, 204]).toContain(response.status()); // allow either
});

