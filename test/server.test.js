const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

const BASE_URL = "http://127.0.0.1:3000";
let server;

async function waitForServer(timeoutMs = 15000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(`${BASE_URL}/`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("Server did not start within timeout");
}

test.before(async () => {
  server = spawn(process.execPath, ["server.js"], {
    cwd: process.cwd(),
    stdio: "ignore",
    env: process.env
  });
  await waitForServer();
});

test.after(() => {
  if (server && !server.killed) server.kill();
});

test("all application pages return successfully", async () => {
  const pages = [
    "index.html",
    "registration.html",
    "admin.html",
    "manage-subjects.html",
    "admin-preferences.html",
    "admin-workload.html",
    "Timetable_rules.html",
    "sorted-preferences.html",
    "faculty.html",
    "faculty_time_preference.html",
    "student.html",
    "student-login.html"
  ];

  for (const page of pages) {
    const response = await fetch(`${BASE_URL}/${page}`);
    assert.equal(response.status, 200, `${page} should return HTTP 200`);
  }
});

test("core read-only APIs return JSON", async () => {
  const endpoints = [
    "/api/active-semester",
    "/api/preference-deadline",
    "/api/subjects",
    "/admin/pending-faculty",
    "/admin/approved-faculty",
    "/admin/get-subjects",
    "/admin/get-all-config",
    "/admin/get-subjects-data",
    "/api/rooms",
    "/api/timetable-drafts",
    "/api/timetable/versions",
    "/api/admin/timetable-timeslots",
    "/admin/deadline-status",
    "/api/schema-constraints",
    "/admin/workload-config-with-constraints"
  ];

  for (const endpoint of endpoints) {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    assert.equal(response.status, 200, `${endpoint} should return HTTP 200`);
    assert.match(response.headers.get("content-type") || "", /application\/json/i);
  }
});

test("subject API exposes department and parallel group fields", async () => {
  const response = await fetch(`${BASE_URL}/api/subjects`);
  assert.equal(response.status, 200);
  const subjects = await response.json();
  assert.ok(Array.isArray(subjects));
  assert.ok(subjects.length > 0);
  assert.ok(Object.hasOwn(subjects[0], "department"));
  assert.ok(Object.hasOwn(subjects[0], "parallelGroupId"));
});
