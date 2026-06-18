class Task {
   addTask(name){

   let task =
   new Task(this.currentId, name);

   this.tasks.push(task);

   this.currentId++;
}
displayTasks(){

   let list =
   document.getElementById("taskList");

   list.innerHTML = "";

   this.tasks.forEach(task => {

      list.innerHTML +=
      `
      <div class="task-card">

      <h3>${task.name}</h3>

      <p>ID : ${task.id}</p>

      <button onclick="deleteTask(${task.id})">
      Delete
      </button>

      </div>
      `;
   });
}
deleteTask(id){

   this.tasks =
   this.tasks.filter(
      task => task.id !== id
   );

}
function addTask(){

   let name =
   document.getElementById(
      "taskName"
   ).value;

   manager.addTask(name);

   manager.displayTasks();
}
function deleteTask(id){

   manager.deleteTask(id);

   manager.displayTasks();
}

   constructor(id, name) {
      this.id = id;
      this.name = name;
   }

}
let manager =
new TaskManager();
class TaskManager {

   constructor() {
      this.tasks = [];
      this.currentId = 1;
   }

}