const PROBLEMS_KEY = "coding_practice_problems_v2";
const PROFILES_KEY = "coding_practice_profiles";
const THEME_KEY = "coding_practice_theme";

const starterProblems = [
  { id: 1, title: "Two Sum", platform: "LeetCode", topic: "Arrays", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/two-sum/" },
  { id: 2, title: "Best Time to Buy and Sell Stock", platform: "LeetCode", topic: "Arrays", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { id: 3, title: "Maximum Subarray (Kadane's)", platform: "LeetCode", topic: "Arrays", difficulty: "Medium", status: "To Revise", link: "https://leetcode.com/problems/maximum-subarray/" },
  { id: 4, title: "Valid Palindrome", platform: "LeetCode", topic: "Strings", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/valid-palindrome/" },
  { id: 5, title: "Longest Substring Without Repeating Characters", platform: "LeetCode", topic: "Strings", difficulty: "Medium", status: "Pending", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { id: 6, title: "Reverse Linked List", platform: "LeetCode", topic: "Linked Lists", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/reverse-linked-list/" },
  { id: 7, title: "Detect Cycle in Linked List", platform: "GeeksforGeeks", topic: "Linked Lists", difficulty: "Medium", status: "To Revise", link: "https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/1" },
  { id: 8, title: "Merge Two Sorted Lists", platform: "LeetCode", topic: "Linked Lists", difficulty: "Easy", status: "Pending", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { id: 9, title: "Merge Sort", platform: "GeeksforGeeks", topic: "Sorting", difficulty: "Medium", status: "Solved", link: "https://www.geeksforgeeks.org/problems/merge-sort/1" },
  { id: 10, title: "Quick Sort", platform: "GeeksforGeeks", topic: "Sorting", difficulty: "Medium", status: "Pending", link: "https://www.geeksforgeeks.org/problems/quick-sort/1" },
  { id: 11, title: "Subsets (Power Set)", platform: "LeetCode", topic: "Recursion", difficulty: "Medium", status: "Pending", link: "https://leetcode.com/problems/subsets/" },
  { id: 12, title: "N-Queens", platform: "LeetCode", topic: "Recursion", difficulty: "Hard", status: "To Revise", link: "https://leetcode.com/problems/n-queens/" },
  { id: 13, title: "Invert Binary Tree", platform: "LeetCode", topic: "Trees", difficulty: "Easy", status: "Pending", link: "https://leetcode.com/problems/invert-binary-tree/" },
  { id: 14, title: "Climbing Stairs", platform: "LeetCode", topic: "Dynamic Programming", difficulty: "Easy", status: "Pending", link: "https://leetcode.com/problems/climbing-stairs/" },
  { id: 15, title: "0/1 Knapsack Problem", platform: "GeeksforGeeks", topic: "Dynamic Programming", difficulty: "Hard", status: "Pending", link: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1" }
];

const starterProfiles = {
  leetcode: "https://leetcode.com/",
  gfg: "https://www.geeksforgeeks.org/",
  codechef: "https://www.codechef.com/",
  hackerrank: "https://www.hackerrank.com/"
};

let problems = getProblems();
let profiles = getProfiles();
let currentTab = "All";
let highlightedId = null;

function getProblems() {
  const saved = localStorage.getItem(PROBLEMS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(PROBLEMS_KEY, JSON.stringify(starterProblems));
  return starterProblems;
}

function saveProblems() {
  localStorage.setItem(PROBLEMS_KEY, JSON.stringify(problems));
}

function getProfiles() {
  const saved = localStorage.getItem(PROFILES_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(PROFILES_KEY, JSON.stringify(starterProfiles));
  return starterProfiles;
}

function saveProfiles() {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hide");
  setTimeout(function () {
    toast.classList.add("hide");
  }, 2500);
}

function showProfiles() {
  const box = document.getElementById("profiles-list");
  box.innerHTML = "";

  const list = [
    { name: "LeetCode", url: profiles.leetcode },
    { name: "GeeksforGeeks", url: profiles.gfg },
    { name: "CodeChef", url: profiles.codechef },
    { name: "HackerRank", url: profiles.hackerrank }
  ];

  let added = 0;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (item.url && item.url.trim() !== "") {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.className = "profile-link";
      a.textContent = item.name + " ↗";
      box.appendChild(a);
      added++;
    }
  }

  if (added === 0) {
    box.innerHTML = "<p>No profile links added yet.</p>";
  }

  document.getElementById("leetcode-url").value = profiles.leetcode || "";
  document.getElementById("gfg-url").value = profiles.gfg || "";
  document.getElementById("codechef-url").value = profiles.codechef || "";
  document.getElementById("hackerrank-url").value = profiles.hackerrank || "";
}

function loadTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const btn = document.getElementById("theme-btn");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    btn.textContent = "Light Mode";
  } else {
    document.body.classList.remove("dark-mode");
    btn.textContent = "Dark Mode";
  }
}

function updateStats() {
  let totalSolved = 0;
  let easySolved = 0;
  let mediumSolved = 0;
  let hardSolved = 0;
  let reviseCount = 0;
  let pendingCount = 0;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    if (p.status === "Solved") {
      totalSolved++;
      if (p.difficulty === "Easy") {
        easySolved++;
      } else if (p.difficulty === "Medium") {
        mediumSolved++;
      } else if (p.difficulty === "Hard") {
        hardSolved++;
      }
    } else if (p.status === "To Revise") {
      reviseCount++;
    } else {
      pendingCount++;
    }
  }

  document.getElementById("total-solved").textContent = totalSolved;
  document.getElementById("easy-solved").textContent = easySolved;
  document.getElementById("medium-solved").textContent = mediumSolved;
  document.getElementById("hard-solved").textContent = hardSolved;

  document.getElementById("tab-all").textContent = problems.length;
  document.getElementById("tab-solved").textContent = totalSolved;
  document.getElementById("tab-revise").textContent = reviseCount;
  document.getElementById("tab-pending").textContent = pendingCount;

  let total = problems.length;
  let percent = 0;
  if (total > 0) {
    percent = Math.round((totalSolved / total) * 100);
  }

  document.getElementById("progress-text").textContent = "Sheet Progress (" + totalSolved + " / " + total + " Solved)";
  document.getElementById("progress-percent").textContent = percent + "%";
  document.getElementById("progress-fill").style.width = percent + "%";
}

function showTopicBreakdown() {
  const box = document.getElementById("topic-list");
  box.innerHTML = "";

  const counts = {};

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    if (!counts[p.topic]) {
      counts[p.topic] = { total: 0, solved: 0 };
    }
    counts[p.topic].total++;
    if (p.status === "Solved") {
      counts[p.topic].solved++;
    }
  }

  const topicNames = Object.keys(counts);

  for (let i = 0; i < topicNames.length; i++) {
    const name = topicNames[i];
    const total = counts[name].total;
    const solved = counts[name].solved;
    const percent = Math.round((solved / total) * 100);

    const div = document.createElement("div");
    div.className = "topic-item";
    div.innerHTML =
      '<div class="topic-top">' +
        '<span>' + name + '</span>' +
        '<span>' + solved + ' / ' + total + ' (' + percent + '%)</span>' +
      '</div>' +
      '<div class="topic-bar-bg">' +
        '<div class="topic-bar-fill" style="width: ' + percent + '%"></div>' +
      '</div>';

    box.appendChild(div);
  }
}

function getDiffTag(difficulty) {
  if (difficulty === "Easy") {
    return "tag-easy";
  } else if (difficulty === "Medium") {
    return "tag-medium";
  } else {
    return "tag-hard";
  }
}

function getStatusTag(status) {
  if (status === "Solved") {
    return "tag-solved";
  } else if (status === "To Revise") {
    return "tag-revise";
  } else {
    return "tag-pending";
  }
}

function showProblems() {
  const tbody = document.getElementById("table-body");
  const search = document.getElementById("search-box").value.toLowerCase();
  const topicFilter = document.getElementById("filter-topic").value;
  const diffFilter = document.getElementById("filter-difficulty").value;

  tbody.innerHTML = "";
  let shownCount = 0;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];

    const matchSearch = p.title.toLowerCase().includes(search);
    const matchTopic = topicFilter === "All" || p.topic === topicFilter;
    const matchDiff = diffFilter === "All" || p.difficulty === diffFilter;
    const matchStatus = currentTab === "All" || p.status === currentTab;

    if (!matchSearch || !matchTopic || !matchDiff || !matchStatus) {
      continue;
    }

    let titlePart = p.title;
    if (p.link && p.link.trim() !== "") {
      titlePart = '<a href="' + p.link + '" target="_blank">' + p.title + '</a>';
    }

    const row = document.createElement("tr");
    if (p.id === highlightedId) {
      row.className = "highlight-row";
    }

    row.innerHTML =
      '<td>' + titlePart + '</td>' +
      '<td>' + p.platform + '</td>' +
      '<td>' + p.topic + '</td>' +
      '<td><span class="tag ' + getDiffTag(p.difficulty) + '">' + p.difficulty + '</span></td>' +
      '<td><span class="tag ' + getStatusTag(p.status) + '">' + p.status + '</span></td>' +
      '<td>' +
        '<button class="small-btn solved-btn" onclick="changeStatus(' + p.id + ', \'Solved\')">Solved</button>' +
        '<button class="small-btn revise-btn" onclick="changeStatus(' + p.id + ', \'To Revise\')">Revise</button>' +
        '<button class="small-btn delete-btn" onclick="removeProblem(' + p.id + ')">Delete</button>' +
      '</td>';

    tbody.appendChild(row);
    shownCount++;
  }

  if (shownCount === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-cell">No sums match your current search or filter.</td></tr>';
  }

  updateStats();
  showTopicBreakdown();
}

function changeStatus(id, newStatus) {
  for (let i = 0; i < problems.length; i++) {
    if (problems[i].id === id) {
      problems[i].status = newStatus;
      break;
    }
  }
  highlightedId = null;
  saveProblems();
  showProblems();
  showToast("Marked as " + newStatus);
}

function removeProblem(id) {
  const temp = [];
  for (let i = 0; i < problems.length; i++) {
    if (problems[i].id !== id) {
      temp.push(problems[i]);
    }
  }
  problems = temp;
  saveProblems();
  showProblems();
  showToast("Problem deleted");
}

function pickRandomProblem() {
  const unsolved = [];
  for (let i = 0; i < problems.length; i++) {
    if (problems[i].status !== "Solved") {
      unsolved.push(problems[i]);
    }
  }

  if (unsolved.length === 0) {
    showToast("All problems are solved! Great job!");
    return;
  }

  const randomIndex = Math.floor(Math.random() * unsolved.length);
  const chosen = unsolved[randomIndex];

  currentTab = "All";
  setActiveTabButton("All");
  document.getElementById("search-box").value = "";
  document.getElementById("filter-topic").value = "All";
  document.getElementById("filter-difficulty").value = "All";

  highlightedId = chosen.id;
  showProblems();
  showToast("Try this sum: " + chosen.title);
}

function setActiveTabButton(statusName) {
  const buttons = document.querySelectorAll(".tab-btn");
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute("data-status") === statusName) {
      buttons[i].classList.add("active-tab");
    } else {
      buttons[i].classList.remove("active-tab");
    }
  }
}

const tabButtons = document.querySelectorAll(".tab-btn");
for (let i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    currentTab = this.getAttribute("data-status");
    highlightedId = null;
    setActiveTabButton(currentTab);
    showProblems();
  });
}

document.getElementById("random-btn").addEventListener("click", pickRandomProblem);

document.getElementById("reset-btn").addEventListener("click", function () {
  currentTab = "All";
  highlightedId = null;
  setActiveTabButton("All");
  document.getElementById("search-box").value = "";
  document.getElementById("filter-topic").value = "All";
  document.getElementById("filter-difficulty").value = "All";
  showProblems();
});

document.getElementById("theme-btn").addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("theme-btn");

  if (isDark) {
    localStorage.setItem(THEME_KEY, "dark");
    btn.textContent = "Light Mode";
  } else {
    localStorage.setItem(THEME_KEY, "light");
    btn.textContent = "Dark Mode";
  }
});

document.getElementById("edit-profiles-btn").addEventListener("click", function () {
  document.getElementById("profiles-form").classList.toggle("hide");
});

document.getElementById("profiles-form").addEventListener("submit", function (e) {
  e.preventDefault();
  profiles.leetcode = document.getElementById("leetcode-url").value.trim();
  profiles.gfg = document.getElementById("gfg-url").value.trim();
  profiles.codechef = document.getElementById("codechef-url").value.trim();
  profiles.hackerrank = document.getElementById("hackerrank-url").value.trim();
  saveProfiles();
  showProfiles();
  document.getElementById("profiles-form").classList.add("hide");
  showToast("Profile links saved");
});

document.getElementById("show-add-btn").addEventListener("click", function () {
  document.getElementById("add-form").classList.toggle("hide");
});

document.getElementById("add-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const newProblem = {
    id: Date.now(),
    title: document.getElementById("problem-name").value.trim(),
    platform: document.getElementById("problem-platform").value,
    topic: document.getElementById("problem-topic").value,
    difficulty: document.getElementById("problem-difficulty").value,
    status: document.getElementById("problem-status").value,
    link: document.getElementById("problem-link").value.trim()
  };

  problems.unshift(newProblem);
  saveProblems();
  showProblems();
  e.target.reset();
  document.getElementById("add-form").classList.add("hide");
  showToast("New sum added");
});

document.getElementById("search-box").addEventListener("input", showProblems);
document.getElementById("filter-topic").addEventListener("change", showProblems);
document.getElementById("filter-difficulty").addEventListener("change", showProblems);

loadTheme();
showProfiles();
showProblems();
