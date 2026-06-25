
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
updateStats();
}

function addTask(){
const title=document.getElementById("title").value;
if(!title){alert("Title required");return;}

const task={
id:Date.now(),
title,
desc:document.getElementById("desc").value,
date:document.getElementById("date").value,
time:document.getElementById("time").value,
priority:document.getElementById("priority").value,
category:document.getElementById("category").value,
completed:false
};

tasks.push(task);
save();
render();
showToast("Task Added");
}

function render(){
taskList.innerHTML="";
tasks.forEach(t=>{
const div=document.createElement("div");
div.className=`task ${t.priority} ${t.completed?'completed':''}`;
div.draggable=true;

div.innerHTML=`
<div>
<b>${t.title}</b><br>
<small>${t.desc||""}</small><br>
<small>${t.date||""} ${t.time||""}</small>
</div>

<div>
<input type="checkbox" ${t.completed?"checked":""} onchange="toggle(${t.id})">
<button onclick="del(${t.id})">Delete</button>
</div>
`;

taskList.appendChild(div);
});
}

function toggle(id){
tasks=tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t);
save();
render();
}

function del(id){
if(confirm("Delete task?")){
tasks=tasks.filter(t=>t.id!==id);
save();
render();
showToast("Task Deleted");
}
}

function updateStats(){
document.getElementById("total").innerText=tasks.length;
document.getElementById("completed").innerText=tasks.filter(t=>t.completed).length;
document.getElementById("pending").innerText=tasks.filter(t=>!t.completed).length;
document.getElementById("progress").innerText=
tasks.length?Math.round((tasks.filter(t=>t.completed).length/tasks.length)*100):0+"%";
}

function showToast(msg){
const toast=document.createElement("div");
toast.className="toast";
toast.innerText=msg;
document.getElementById("toast").appendChild(toast);
setTimeout(()=>toast.remove(),2000);
}

document.getElementById("addBtn").addEventListener("click",addTask);

render();
updateStats();
