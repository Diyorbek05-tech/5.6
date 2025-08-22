
    let taskList = document.getElementById("taskList");
    let progressFill = document.getElementById("progressFill");
    let progressText = document.getElementById("progressText");

    function addTask() {
      let taskInput = document.getElementById("taskInput");
      let taskValue = taskInput.value.trim();
      if (taskValue === "") return;

      let li = document.createElement("li");
      let span = document.createElement("span");
      span.textContent = taskValue;

      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.onchange = function () {
        li.classList.toggle("completed");
        updateProgress();
      };

      let actions = document.createElement("div");
      actions.className = "actions";

      // Delete
      let delBtn = document.createElement("button");
      delBtn.innerHTML = "❌";
      delBtn.onclick = function () {
        li.remove();
        updateProgress();
      };

      actions.appendChild(delBtn);

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(actions);

      taskList.appendChild(li);
      taskInput.value = "";
      updateProgress();
    }

    function updateProgress() {
      let allTasks = taskList.querySelectorAll("li");
      let completedTasks = taskList.querySelectorAll("li.completed");
      let percent = allTasks.length ? Math.round((completedTasks.length / allTasks.length) * 100) : 0;
      progressFill.style.width = percent + "%";
      progressText.textContent = percent + "%";
    }