
let form = document.getElementById("todoform");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

form.addEventListener("submit", (event) =>{
    event.preventDefault()
    let taskText = taskInput.value.trim()

    if(taskText === "") return;

    
    let li = document.createElement("li")
    li.classList.add("task-item")
    li.textContent = taskText

    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = ""
    deleteBtn.classList.add("deleteBtn")
    
    
    deleteBtn.addEventListener("click", () => {
        li.remove()
    })

    li.appendChild(deleteBtn)
    taskList.appendChild(li)
   
    taskInput.value = "";

});