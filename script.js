function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const taskList = document.getElementById("taskList");

    const listItem = document.createElement("li");
    const taskName = document.createElement("span");
    taskName.textContent = taskText;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";
    completeButton.style.marginLeft = "15px";

    completeButton.onclick = function () {
        const isCompleted = taskName.classList.toggle("completed");

        taskName.style.textDecoration = isCompleted
            ? "line-through"
            : "none";

        completeButton.textContent = isCompleted
            ? "Undo"
            : "Complete";
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.style.marginLeft = "10px";

    deleteButton.onclick = function () {
        taskList.removeChild(listItem);
    };

    listItem.appendChild(taskName);
    listItem.appendChild(completeButton);
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);
    input.value = "";
}
