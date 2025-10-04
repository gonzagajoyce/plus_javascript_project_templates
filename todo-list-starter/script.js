
const addTask = () => {
    const newTask = document.getElementById("new-task-text");
    if (newTask.value) {
        todoTasks.push(newTask.value);
        todoTasksStatus.push(false);
        newTask.value = "";
        updateTodoList();
    }
};

const updateTodoList = () => {
    const todoList = document.getElementById("todo-list");
    todoList.innerHTML = "";
    for (const [index, task] of todoTasks.entries()) {
        const newTodoTaskElement = createNewTodoItemElement(task, index);
        todoList.appendChild(newTodoTaskElement);
    }
};

const createNewTodoItemElement = (task, index) => {
    const newTodoTaskTextElement = document.createElement("p");
    newTodoTaskTextElement.innerText = task;

    if (todoTasksStatus[index] == true) {
        newTodoTaskTextElement.classList.add("complete"); 
    }
    
    const newTodoTaskElement = document.createElement("li");
    newTodoTaskElement.appendChild(newTodoTaskTextElement);

    const completeButton = document.createElement("input");
    completeButton.type = "button";
    completeButton.value = "Complete";
    completeButton.onclick = function () {
        toggleComplete(index);
};
    newTodoTaskElement.appendChild(completeButton);
    return newTodoTaskElement;
};

const toggleComplete = (index) => {
    if (todoTasksStatus [index] == false) {
        todoTasksStatus [index] = true;
        } else {
        todoTasksStatus [index] = false;
        }
        updateTodoList();
};

let todoTasks = ["Walk Chilli", "Make Dinner"];
let todoTasksStatus = [false, true];
updateTodoList();

const todoList = document.getElementById("todo-list");

for (const [index, task] of todoTasks.entries()) {
    const newTodoTaskElement = createNewTodoItemElement(task, index);

    todoList.appendChild(newTodoTaskElement);
}
