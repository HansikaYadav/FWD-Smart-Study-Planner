let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
const taskList=document.getElementById("taskList");
const addBtn=document.getElementById("addBtn");
const taskName=document.getElementById("taskName");
const taskDate=document.getElementById("taskDate");
const taskPriority=document.getElementById("taskPriority");
const searchTask=document.getElementById("searchTask");
const progressFill=document.getElementById("progressFill");
const progressPercent=document.getElementById("progressPercent");

function renderTasks(filter=""){
    taskList.innerHTML="";
    let completed=0;
    tasks.filter(t=>t.name.toLowerCase().includes(filter.toLowerCase())).forEach((t,i)=>{
        const div=document.createElement("div");
        div.className="task-item";
        div.innerHTML=`<span>${t.name} - ${t.date} - ${t.priority}</span>
        <button onclick="deleteTask(${i})"><i class="fas fa-trash"></i></button>
        <button onclick="toggleComplete(${i})">${t.completed?"✅":"⬜"}</button>`;
        taskList.appendChild(div);
        if(t.completed) completed++;
    });
    const percent=tasks.length?Math.round((completed/tasks.length)*100):0;
    progressFill.style.width=percent+"%";
    progressPercent.innerText=percent+"%";
}

function addTask(){
    if(taskName.value && taskDate.value){
        tasks.push({name:taskName.value,date:taskDate.value,priority:taskPriority.value,completed:false});
        localStorage.setItem("tasks",JSON.stringify(tasks));
        taskName.value="";taskDate.value="";taskPriority.value="High";
        renderTasks();
    }
}

function deleteTask(i){
    tasks.splice(i,1);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    renderTasks();
}

function toggleComplete(i){
    tasks[i].completed=!tasks[i].completed;
    localStorage.setItem("tasks",JSON.stringify(tasks));
    renderTasks();
}

addBtn.addEventListener("click",addTask);
searchTask.addEventListener("input",(e)=>renderTasks(e.target.value));
renderTasks();
