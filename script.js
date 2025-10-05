const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const quoteBox = document.getElementById("quote");
    const progress = document.getElementById("progress");
    const dateTime = document.getElementById("dateTime");
    const themeBtn = document.querySelector(".theme-toggle");

    class Task {
      constructor(name) {
        this.name = name;
        this.time = new Date().toLocaleTimeString();
      }
    }

    const tasks = [];

    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((t, i) => {
        const div = document.createElement("div");
        div.className = "task";
        div.innerHTML = `
          <span>${i + 1}. ${t.name} <small>(${t.time})</small></span>
          <span class="remove" onclick="removeTask(${i})">✖</span>
        `;
        taskList.appendChild(div);
      });
      updateProgress();
    }

    function addTask() {
      const name = taskInput.value.trim();
      if (!name) {
        alert("Please enter a task!");
        return;
      }
      const newTask = new Task(name);
      tasks.push(newTask);
      taskInput.value = "";
      renderTasks();
    }

    function removeTask(i) {
      tasks.splice(i, 1);
      renderTasks();
    }

    function updateProgress() {
      const percent = tasks.length ? Math.min(tasks.length * 10, 100) : 0;
      progress.style.width = percent + "%";
    }

    async function loadQuote() {
      quoteBox.textContent = "Fetching motivation...";
      const quotes = [
        "Discipline beats motivation every time.",
        "Success = Consistency × Patience.",
        "Each small win is a big step forward.",
        "Don’t wish it was easy — make yourself stronger.",
        "Keep going. You’re doing better than you think."
      ];
      await new Promise(res => setTimeout(res, 1500));
      quoteBox.textContent = "💬 " + quotes[Math.floor(Math.random() * quotes.length)];
    }

    function updateDateTime() {
      const now = new Date();
      dateTime.textContent = `${now.toLocaleDateString()} • ${now.toLocaleTimeString()}`;
    }

    function randomBg() {
      const colors = ["#f4f6f9", "#fce4ec", "#e8f5e9", "#e3f2fd", "#fff3e0"];
      document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
    }

    addBtn.addEventListener("click", addTask);
    themeBtn.addEventListener("click", () => document.body.classList.toggle("dark"));
    setInterval(updateDateTime, 1000);
    window.addEventListener("load", () => {
      loadQuote();
      randomBg();
      updateDateTime();
    });