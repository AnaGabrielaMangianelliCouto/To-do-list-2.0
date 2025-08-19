function addTask(){
    const taskInput = document.getElementById("taskinput");
    const taskText = taskInput.value.trim();


    if (taskText === ""){
        alert("Por favor, digite uma tarefa...")
        return;
    }

    const li = document.createElement("li")
    li.content = taskText;
    
    li.addEventListener("click", function(){
        li.classlist.toggle("completed")
    });
    const removerButton= document.createElement("button")
    removerButton.textContent = "remover";
    removerButton.addEventListener("click", function (e){
        e.stopImmediatePropagation();
        li.remove();

    });
    li.appendChild(removerButton);
    const TaskList= document.getElementById('taskList')
    TaskList.appendChild(li);
    taskInput.value=""
}
