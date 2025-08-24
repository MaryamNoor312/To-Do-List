  function addTask() {
      let input = document.getElementById("taskInput");
      let taskText = input.value.trim();

      if (taskText === "") {
        alert("⚠ Please enter a task");
        return;
      }

      let li = document.createElement("li");
      let spanText = document.createElement("span");
      spanText.textContent = taskText;

      let icons = document.createElement("div");
      icons.classList.add("icons");

      let doneIcon = document.createElement("span");
      doneIcon.textContent = "✅";
      doneIcon.onclick = () => spanText.classList.toggle("done");

      let deleteIcon = document.createElement("span");
      deleteIcon.textContent = "❌";
      deleteIcon.onclick = () => li.remove();


      icons.appendChild(doneIcon);
      icons.appendChild(deleteIcon);

      li.appendChild(spanText);
      li.appendChild(icons);

      document.getElementById("taskList").appendChild(li);
      input.value = "";
    }