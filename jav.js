let heading = document.getElementById("heading");
let result = document.getElementById("count");
  let count = 0;
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let list= document.getElementById("list");
let next = document.getElementById("new");
let text = document.getElementById("text");
text.setAttribute("placeholder","Enter your text");
text.addEventListener("click",function(){
     text.style.border = "2px solid #2563EB";
})
let btn = document.getElementById("btn");
text.addEventListener("keypress",function(event){
    if(event.key ==="Enter"){
        btn.click();
    }
})
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {

    tasks.forEach(function(task){

        let box= document.createElement("input");
        let left = document.createElement("div");
        let taskbox = document.createElement("div");
        let head = document.createElement("p");
        let del = document.createElement("button");

        del.textContent = "Delete";

        box.setAttribute("type","checkbox");

        taskbox.classList.add("task");
        taskbox.classList.add("item");

        left.classList.add("left");

        head.textContent = task;

        left.appendChild(box);
        left.appendChild(head);

        taskbox.appendChild(left);
        taskbox.appendChild(del);

        list.appendChild(taskbox);

        del.addEventListener("click",function(){

            taskbox.remove();

            let index = tasks.indexOf(head.textContent);

            tasks.splice(index,1);

            saveTasks();

            count--;

            result.textContent = "Tasks: " + count;

            if(count===0){
                next.style.visibility="visible";
            }

        });

        box.addEventListener("change",function(){

            if(box.checked){
                head.style.textDecoration="line-through";
            }
            else{
                head.style.textDecoration="none";
            }

        });

    });

    count = tasks.length;

    result.textContent = "Tasks: " + count;

    if(count>0){
        next.style.visibility="hidden";
    }

}
loadTasks();
btn.addEventListener("click",function(){
    text.style.border = "2px solid #2563EB";
    if(text.value ===""){ 
       alert("Enter task first!!");
    }
    else{
    next.style.visibility = "hidden";
    let box= document.createElement("input");
    let left = document.createElement("div");
    let taskbox = document.createElement("div");
    let head = document.createElement("p");
    let del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click",function(){
  let index = tasks.indexOf(head.textContent);

tasks.splice(index,1);

saveTasks();
    taskbox.remove();
    count=count-1;
     result.textContent = "Tasks: "+ count;
      if(count === 0 ){
          next.style.visibility = "visible"
    }
    })
    box.addEventListener("change",function(){
        if(box.checked === true){
            head.style.textDecoration = "line-through";
        }
        else{
            head.style.textDecoration = "none";
        }
       
    })
    count = count+1;
    result.textContent = "Tasks: "+ count;
    box.setAttribute("type","checkbox");
    taskbox.classList.add("task");
    taskbox.classList.add("item");
    head.textContent = text.value;
    tasks.push(text.value);
saveTasks();
    left.classList.add("left");
    left.appendChild(box);
    left.appendChild(head);
    taskbox.appendChild(left);
    taskbox.appendChild(del);
    
    list.appendChild(taskbox);
    

    text.value = "";
    }
})


