import test from "node:test";
import assert from "node:assert/strict";
import { getTodos } from "./todos.js";

const baseUrl = "http://api.test/todos";

test("sends one GET to the base URL with the bearer token", async () => {
  const calls = [];
  const http = {
    get: async (...args) => {
      calls.push(args);
      return { data: [] };
    },
  };

  await getTodos(http, baseUrl, "abc");

  assert.deepEqual(calls, [
    [baseUrl, { headers: { Authorization: "Bearer abc", Accept: "*/*" } }],
  ]);
});

test("returns the response body", async () => {
  const data = [{ id: 1, task: "Write tests", completed: false }];
  const http = { get: async () => ({ data, status: 200 }) };

  assert.equal(await getTodos(http, baseUrl, "abc"), data);
});

test("passes a request error on to the caller", async () => {
  const failure = new Error("Request failed with status code 401");
  const http = {
    get: async () => {
      throw failure;
    },
  };

  await assert.rejects(getTodos(http, baseUrl, "abc"), (err) => err === failure);
});
