function addTask(){

let taskInput=document.getElementById("taskInput");
let taskDate=document.getElementById("taskDate");

if(taskInput.value===""){
alert("Enter a task");
return;
}

let li=document.createElement("li");

li.innerHTML=`
<div>
<span class="taskText">${taskInput.value}</span><br>
<small>${taskDate.value}</small>
</div>

<div class="actions">
<button onclick="completeTask(this)">✓</button>
<button onclick="editTask(this)">Edit</button>
<button onclick="deleteTask(this)">Delete</button>
</div>
`;

document.getElementById("taskList").appendChild(li);

taskInput.value="";
taskDate.value="";
}

function completeTask(btn){

let task=btn.parentElement.parentElement;

task.classList.toggle("completed");
}

function deleteTask(btn){

btn.parentElement.parentElement.remove();
}

function editTask(btn){

let taskText=btn.parentElement.parentElement
.querySelector(".taskText");

let newTask=prompt("Edit Task",taskText.innerText);

if(newTask!==null){
taskText.innerText=newTask;
}
}