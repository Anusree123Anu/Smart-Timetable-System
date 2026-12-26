(function () {
  if (!/\.github\.io$/.test(location.hostname)) return;

  const originalFetch = window.fetch.bind(window);
  const subjects = [
    { _id: "demo-subject-1", semester: 3, name: "Data Structures", code: "ITT201", abbreviation: "DS", credit: 4, weeklyHours: 4, type: "Theory", department: "IT", parallelGroupId: "" },
    { _id: "demo-subject-2", semester: 3, name: "Data Structures Lab", code: "ITL201", abbreviation: "DS LAB", credit: 2, weeklyHours: 3, type: "Lab", department: "IT", parallelGroupId: "LAB-A" },
    { _id: "demo-subject-3", semester: 5, name: "Web Application Development", code: "ITT301", abbreviation: "WAD", credit: 4, weeklyHours: 4, type: "Theory", department: "IT", parallelGroupId: "" },
    { _id: "demo-subject-4", semester: 5, name: "Operating Systems Concepts", code: "ITT303", abbreviation: "OS", credit: 4, weeklyHours: 4, type: "Theory", department: "IT", parallelGroupId: "" },
    { _id: "demo-subject-5", semester: 6, name: "Mini Project", code: "ITD334", abbreviation: "MP", credit: 2, weeklyHours: 3, type: "Project", department: "IT", parallelGroupId: "PROJECT-A" }
  ];

  function json(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json" }
    });
  }

  function refreshInternalPageLinks() {
    document.querySelectorAll("a[href]").forEach(anchor => {
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const target = new URL(href, location.href);
      if (target.origin !== location.origin || !/\.html$/i.test(target.pathname)) return;

      target.searchParams.set("demo", "20261228");
      anchor.href = target.href;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshInternalPageLinks);
  } else {
    refreshInternalPageLinks();
  }

  window.fetch = async function (input, init = {}) {
    const url = typeof input === "string" ? input : input.url;
    const path = url.startsWith("http") ? new URL(url).pathname : url.split("?")[0];
    const method = (init.method || (typeof input !== "string" && input.method) || "GET").toUpperCase();

    if (!path.startsWith("/") && !path.startsWith("api/")) return originalFetch(input, init);

    if (path === "/api/subjects" || path === "/admin/get-subjects" || path === "/admin/get-subjects-data") {
      return path === "/admin/get-subjects-data"
        ? json({ success: true, subjects })
        : json(subjects);
    }
    if (path === "/api/active-semester") return json({ success: true, semesterType: "ALL" });
    if (path === "/api/preference-deadline" || path === "/admin/deadline-status") {
      return json({ deadline: null, locked: false, success: true, status: "open" });
    }
    if (path === "/admin/all-preferences") return json([]);
    if (path === "/admin/sorted-preferences") {
      return json({
        success: true,
        submitted: [],
        notSubmitted: [
          { username: "demo.faculty", name: "Demo Faculty", designation: "Assistant Professor", experience: 5 }
        ]
      });
    }
    if (path === "/admin/pending-faculty") return json({ faculty: [] });
    if (path === "/admin/approved-faculty") {
      return json({
        faculty: [
          { _id: "demo-faculty-1", name: "Demo Faculty", username: "demo.faculty", role: "Assistant Professor", department: "IT", experience: 5, approved: true }
        ]
      });
    }
    if (path === "/admin/faculty-preferences") return json({ faculty: [] });
    if (path === "/admin/get-timeline") return json({ success: true, rules: {} });
    if (path === "/admin/get-workload-config" || path === "/faculty/workload-config") {
      return json({ success: true, config: {} });
    }
    if (path === "/admin/global-faculty-counts") {
      return json({ success: true, counts: {} });
    }
    if (path === "/admin/get-all-config") {
      return json({ success: true, subjects, facultyCounts: {}, workloadConfig: {} });
    }
    if (path === "/api/rooms") return json({ success: true, rooms: [{ name: "Room 101" }, { name: "Room 102" }] });
    if (path === "/api/timetable-drafts") return json({ success: true, drafts: [] });
    if (path === "/api/timetable/versions") return json({ success: true, versions: [] });
    if (path === "/api/admin/timetable-timeslots") return json({ success: true, timeslots: [] });
    if (path === "/api/schema-constraints") return json({ success: true, constraints: {} });
    if (path === "/admin/workload-config-with-constraints") return json({ success: true, config: {}, constraints: {} });
    if (path === "/admin/get-allocations") return json({ success: true, facultyResults: [], unallocatedSubjects: subjects, summary: { totalFaculties: 0, totalSubjects: subjects.length, allocatedSubjects: 0, unallocatedSubjects: subjects.length } });
    if (path === "/faculty/info") {
      return json({ success: true, faculty: { _id: "demo-faculty-1", name: "Demo Faculty", username: "demo.faculty", role: "Assistant Professor", department: "IT", experience: 5 } });
    }
    if (path === "/faculty/get-preferences") return json({ theoryPreferences: [], labPreferences: [] });
    if (path === "/faculty/get-time-preferences") return json({ success: true, data: {} });
    if (path === "/faculty/allocations" || path === "/faculty/my-allocations") return json({ success: true, allocations: [] });
    if (path === "/faculty/my-timetable") {
      return json({
        success: true,
        timetable: {
          Monday: {},
          Tuesday: {},
          Wednesday: {},
          Thursday: {},
          Friday: {}
        }
      });
    }
    if (path === "/admin/timeslots") {
      return json({ success: true, timeSlots: ["09:00 AM - 10:00 AM", "10:00 AM - 11:00 AM", "11:00 AM - 12:00 PM", "01:00 PM - 02:00 PM", "02:00 PM - 03:00 PM"] });
    }
    if (path === "/faculty/absences") return json({ success: true, absences: [] });
    if (path === "/api/admin/absences") return json({ success: true, absences: [] });
    if (path === "/substitution-history") return json({ success: true, data: [] });
    if (path === "/api/admin/faculty-availability") return json({ success: true, freeFaculties: [] });
    if (path === "/available-faculty") return json({ success: true, faculty: [] });
    if (path === "/api/student/get-timetable") return json({ success: true, timetable: [], slots: [] });
    if (path === "/api/manual-entries") return json([]);
    if (path === "/api/timetable-drafts/current-draft" || path === "/api/timetable/current-draft") return json({ success: true, draft: null });
    if (path === "/admin/check-student-file") return json({ exists: false, files: [] });
    if (path === "/api/timetable/validate") return json({ success: true, conflicts: [] });
    if (path === "/api/allocations") return json({ success: true, allocations: [] });
    if (path === "/get-free-faculty") return json({ success: true, faculty: [] });

    if (path === "/faculty/login") {
      const body = init.body ? JSON.parse(init.body) : {};
      return json({ success: true, faculty: { id: "demo-faculty-1", name: "Demo Faculty", username: body.username || "demo.faculty", role: "Assistant Professor", department: "IT" } });
    }
    if (path === "/student/login") {
      const body = init.body ? JSON.parse(init.body) : {};
      return json({ success: true, student: { id: "demo-student-1", name: "Demo Student", username: body.email || "demo.student" } });
    }
    if (path === "/admin/check-username") return json({ exists: true });

    if (method !== "GET") {
      if (path.includes("login") || path.includes("forgot-password") || path.includes("request-login")) {
        return json({ success: true, message: "Demo mode: request completed successfully" });
      }
      if (path.startsWith("/api/subjects/")) return json({ success: true, message: "Demo subject updated" });
      return json({ success: true, message: "Demo operation completed", data: [] });
    }

    return json({ success: true, data: [] });
  };
})();
