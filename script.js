const taskInput = document.getElementById("textInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", () => {
  let taskText = taskInput.value;
  if (taskText === "") return;

  // Create element
  const li = document.createElement("li");
  const span = document.createElement("span");
  const deleteBtn = document.createElement("button");
  const editBtn = document.createElement("button");

  // Set content
  span.textContent = taskText;

  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  editBtn.textContent = "Edit";
  deleteBtn.classList = "edit-btn";

  // Append elements
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear Input
  taskInput.value = "";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Delete logic
  editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
      // Switch to edit mode
      const input = document.createElement("input");
      input.type = "text";
      input.value = span.textContent;

      li.replaceChild(input, span);
      editBtn.textContent = "Save";
    } else {
      // save mode
      const input = li.querySelector("input");
      const newText = input.value.trim();

      if (newText === "") return;

      span.textContent = newText;
      li.replaceChild(span, input);
      editBtn.textContent = "Edit";
    }
  });
});
