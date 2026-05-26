function addTask(){

    let input = document.getElementById("taskInput");

    let taskText = input.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button class="deleteBtn">Delete</button>
    `;

    li.querySelector(".deleteBtn").addEventListener("click", function(){
        li.remove();
    });

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}