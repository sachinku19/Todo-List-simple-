function addTask()
{
    const input=document.getElementById("taskInput");
    const realvalue=input.value.trim();

    if(realvalue=="")
    {
        alert("task likh bhai:-:");
        return;
    }
   
    const list=document.createElement("li");

    const taskspan=document.createElement("span");
    taskspan.textContent=realvalue;

    taskspan.addEventListener("click",function()
{
  taskspan.classList.toggle("done");
});

const deletebtn=document.createElement("button");
deletebtn.textContent="X";

deletebtn.onclick=function()
{
    list.remove();
};

list.appendChild(taskspan);
list.appendChild(deletebtn);

document.getElementById("taskList").appendChild(list);
input.value="";
}