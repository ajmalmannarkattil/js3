
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


addBtn.addEventListener("click", addTask);


function addTask(){

    let taskText = taskInput.value.trim();

    if(taskText===""){

        alert("Please enter a task.");
        return;
    }


    let li = document.createElement("li");
    li.className = "list-group-item";


    let span = document.createElement("span");
    span.innerText = taskText;


    let btnDiv = document.createElement("div");
    btnDiv.className="buttons";

    let toggleBtn = document.createElement("button");
    toggleBtn.className="btn btn-warning btn-sm";
    toggleBtn.innerHTML='<i class="bi bi-check-circle"></i>';

    let editBtn=document.createElement("button");
    editBtn.className="btn btn-primary btn-sm";
    editBtn.innerHTML='<i class="bi bi-pencil-square"></i>';
   
    let deleteBtn=document.createElement("button");
    deleteBtn.className="btn btn-danger btn-sm";
    deleteBtn.innerHTML='<i class="bi bi-trash"></i>';
    

    toggleBtn.addEventListener("click",function(){

        span.classList.toggle("task-completed");

    });


    editBtn.addEventListener("click",function(){

        let newTask=prompt("Edit Task",span.innerText);

        if(newTask!==null && newTask.trim()!==""){

            span.innerText=newTask;

        }

    });

  
    deleteBtn.addEventListener("click",function(){

        li.remove();

    });

    btnDiv.appendChild(toggleBtn);
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);


    li.appendChild(span);
    li.appendChild(btnDiv);



    taskList.appendChild(li);


    taskInput.value="";

}