const STORAGE_KEY = "coding_practice_problems";
const TARGET_GOAL = 20;

const defaultProblems = [
  { id: 1, title: "Two Sum", platform: "LeetCode", topic: "Arrays", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/two-sum/" },
  { id: 2, title: "Reverse Linked List", platform: "LeetCode", topic: "Linked Lists", difficulty: "Easy", status: "Solved", link: "https://leetcode.com/problems/reverse-linked-list/" },
  { id: 3, title: "Merge Sort", platform: "GeeksforGeeks", topic: "Sorting", difficulty: "Medium", status: "To Revise", link: "" },
  { id: 4, title: "Longest Substring Without Repeating Characters", platform: "LeetCode", topic: "Strings", difficulty: "Medium", status: "Attempted", link: "" },
  { id: 5, title: "N-Queens", platform: "LeetCode", topic: "Recursion", difficulty: "Hard", status: "To Revise", link: "" }
];

let problems = loadProblems();

function loadProblems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProblems));
  return defaultProblems;
}

function saveProblems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
}

function updateStats() {
  let totalSolved = 0;
  let easyCount = 0;
  let mediumCount = 0;
  let hardCount = 0;

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];
    if (p.status === "Solved") {
      totalSolved++;
      if (p.difficulty === "Easy") easyCount++;
      if (p.difficulty === "Medium") mediumCount++;
      if (p.difficulty === "Hard") hardCount++;
    }
  }

  document.getElementById("total-solved").textContent = totalSolved;
  document.getElementById("easy-count").textContent = easyCount;
  document.getElementById("medium-count").textContent = mediumCount;
  document.getElementById("hard-count").textContent = hardCount;

  let percent = Math.round((totalSolved / TARGET_GOAL) * 100);
  if (percent > 100) percent = 100;

  document.getElementById("progress-percent").textContent = percent + "%";
  document.getElementById("progress-bar-fill").style.width = percent + "%";
}

function getDifficultyClass(difficulty) {
  if (difficulty === "Easy") return "badge-easy";
  if (difficulty === "Medium") return "badge-medium";
  return "badge-hard";
}

function getStatusClass(status) {
  if (status === "Solved") return "badge-solved";
  if (status === "Attempted") return "badge-attempted";
  return "badge-revise";
}

function renderProblems() {
  const listEl = document.getElementById("problem-list");
  const searchText = document.getElementById("search-input").value.toLowerCase();
  const topicFilter = document.getElementById("filter-topic").value;
  const diffFilter = document.getElementById("filter-difficulty").value;
  const statusFilter = document.getElementById("filter-status").value;

  listEl.innerHTML = "";

  for (let i = 0; i < problems.length; i++) {
    const p = problems[i];

    const matchesSearch = p.title.toLowerCase().includes(searchText);
    const matchesTopic = topicFilter === "All" || p.topic === topicFilter;
    const matchesDiff = diffFilter === "All" || p.difficulty === diffFilter;
    const matchesStatus = statusFilter === "All" || p.status === statusFilter;

    if (!matchesSearch || !matchesTopic || !matchesDiff || !matchesStatus) {
      continue;
    }

    const row = document.createElement("tr");

    let titleHTML = p.title;
    if (p.link && p.link.trim() !== "") {
      titleHTML = `<a href="${p.link}" target="_blank" rel="noopener noreferrer">${p.title}</a>`;
    }

    row.innerHTML = `
      <td>${titleHTML}</td>
      <td>${p.platform}</td>
      <td>${p.topic}</td>
      <td><span class="badge ${getDifficultyClass(p.difficulty)}">${p.difficulty}</span></td>
      <td><span class="badge ${getStatusClass(p.status)}">${p.status}</span></td>
      <td>
        <button class="action-btn btn-toggle" onclick="toggleStatus(${p.id})">Next Status</button>
        <button class="action-btn btn-delete" onclick="deleteProblem(${p.id})">Delete</button>
      </td>
    `;

    listEl.appendChild(row);
  }

  updateStats();
}

function toggleStatus(id) {
  for (let i = 0; i < problems.length; i++) {
    if (problems[i].id === id) {
      if (problems[i].status === "Solved") {
        problems[i].status = "To Revise";
      } else if (problems[i].status === "To Revise") {
        problems[i].status = "Attempted";
      } else {
        problems[i].status = "Solved";
      }
      break;
    }
  }
  saveProblems();
  renderProblems();
}

function deleteProblem(id) {
  const updated = [];
  for (let i = 0; i < problems.length; i++) {
    if (problems[i].id !== id) {
      updated.push(problems[i]);
    }
  }
  problems = updated;
  saveProblems();
  renderProblems();
}

document.getElementById("problem-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const newProblem = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    platform: document.getElementById("platform").value,
    topic: document.getElementById("topic").value,
    difficulty: document.getElementById("difficulty").value,
    status: document.getElementById("status").value,
    link: document.getElementById("link").value.trim()
  };

  problems.unshift(newProblem);
  saveProblems();
  renderProblems();
  e.target.reset();
});

document.getElementById("search-input").addEventListener("input", renderProblems);
document.getElementById("filter-topic").addEventListener("change", renderProblems);
document.getElementById("filter-difficulty").addEventListener("change", renderProblems);
document.getElementById("filter-status").addEventListener("change", renderProblems);

renderProblems();
