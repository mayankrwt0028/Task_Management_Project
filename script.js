const downSection = document.getElementById("down-section");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const popupOverlay = document.getElementById("popupOverlay");
const nameProject = document.getElementById("name-project");
const inputOne = document.getElementById("input-one");
const inputTwo = document.getElementById("input-two");
const inputThree = document.getElementById("input-three");
const ProjectDetail = document.getElementById("Project-Detail");

const inputAddTask = document.getElementById("input-add-task");
const addButton = document.getElementById("addbutton");
const deleteBtn = document.getElementById('deleteBtn');

const nameValid =document.getElementById("name-valid");
const descriptionValid = document.getElementById("desciption-valid");
const taskValid = document.getElementById("task-valid")


let currentProjectIndex = null;
let currentTaskIndex = null;
let isEdit = false;


deleteBtn.addEventListener('click',()=>{
  if(currentProjectIndex === null) return;
  const projects = JSON.parse(localStorage.getItem("Project")) || [];
  projects.splice(currentProjectIndex ,1);

  localStorage.setItem("Project", JSON.stringify(projects))
 currentProjectIndex = null;
  ProjectDetail.innerHTML = "";
  downSection.style.display = "none";
  deleteBtn.style.display = "none";
  displayProjects();

})

function displayProjects() {
const savedItem = localStorage.getItem("Project");
if (!savedItem) return;
const projects = JSON.parse(savedItem);
nameProject.innerHTML = "";
  projects.forEach((item, index) => {
 const li = document.createElement("li");
      li.className = "project-list-class";
 li.textContent = item.projectName;
    li.addEventListener("click", () => {
currentProjectIndex = index;
console.log(index);

displayDetail(index);
      downSection.style.display = "block";
      deleteBtn.style.display ="block"
    });
    nameProject.appendChild(li);
 });
}

document.addEventListener("DOMContentLoaded", displayProjects);





function displayDetail(index) {
  console.log(typeof index);
  const projectData = localStorage.getItem("Project");
 if (!projectData) return;
   const projects = JSON.parse(projectData);
const item = projects[index];
  ProjectDetail.innerHTML = "";
  const h3 = document.createElement("h3");
  h3.className = 'project-heading'
  const h4 = document.createElement("h5");
  h4.className = 'project-description'
  h3.textContent = `Project Name : ${item.projectName}`;
  h4.textContent = `Description : ${item.description}`;
  ProjectDetail.appendChild(h3);
  ProjectDetail.appendChild(h4);
const taskHeading = document.createElement("h3");
taskHeading.className = 'project-task'
  taskHeading.textContent = "Tasks";
ProjectDetail.appendChild(taskHeading);
 const ul = document.createElement("ul");
 ul.className = "task-ul"
  if (item.tasks && item.tasks.length > 0) {
 item.tasks.forEach((task, taskIndex) => {
 const li = document.createElement("li");
li.className = "detail-project-list";
li.textContent = task.text;

//Edit button
const editButton = document.createElement("button");
editButton.textContent ="Edit"
editButton.className ="EditButton"

const completeTask = document.createElement("button");
completeTask.className ="completeTask"
completeTask.textContent =
  task.status === "completed"
    ? "Completed"
    : "Active";

completeTask.classList.add(task.status);


ul.appendChild(li);
ul.appendChild(editButton)
ul.appendChild(completeTask)
 editButton.addEventListener('click', ()=>{



  inputAddTask.value = task.text || task;
  currentTaskIndex = taskIndex;
  isEdit = true;
  addButton.textContent ="Save Edit"

})
completeTask.addEventListener("click", () => {
  const projects =
    JSON.parse(localStorage.getItem("Project")) || [];

  const currentTask =
    projects[currentProjectIndex].tasks[taskIndex];

  if (currentTask.status === "active") {
    currentTask.status = "completed";

    completeTask.classList.remove("active");
    completeTask.classList.add("completed");
    completeTask.textContent = "Completed";
  } else {
    currentTask.status = "active";

    completeTask.classList.remove("completed");
    completeTask.classList.add("active");
    completeTask.textContent = "Active";
  }

  localStorage.setItem(
    "Project",
    JSON.stringify(projects)
  );
});

    });
  } else {
const li = document.createElement("li");
 li.textContent = "No Tasks Added Yet";
 li.className = "no-task-detail"


 ul.appendChild(li);
  }ProjectDetail.appendChild(ul);
//delete button;
  

}

addButton.addEventListener("click", () => {
const taskValue = inputAddTask.value.trim();
if (!taskValue) {
return;
}
// if (currentProjectIndex === null) {
// return;
//   }
const projects = JSON.parse(localStorage.getItem("Project")) || [];

// projects[currentProjectIndex].tasks.push(taskValue);
if(currentTaskIndex !==null && isEdit){
projects[currentProjectIndex].tasks[currentTaskIndex].text = taskValue;
 isEdit = false;

currentTaskIndex =null;
addButton.textContent = "Add Task"
}else{
 projects[currentProjectIndex].tasks.push({
  text: taskValue,
  status: "active"
});
}
localStorage.setItem("Project",JSON.stringify(projects) );
 displayDetail(currentProjectIndex);
inputAddTask.value = "";
});
openBtn.addEventListener("click", () => {
  


  popupOverlay.style.display = "block";
});

closeBtn.addEventListener("click", () => {



  const projectName = inputOne.value.trim();
  const description = inputTwo.value.trim();
  const firstTask = inputThree.value.trim();

nameValid.textContent ="";
descriptionValid.textContent = "";
taskValid.textContent = "";
let isValid = true;
if(projectName === ""){
  nameValid.textContent ="Please Enter the Task"
  isValid = false;
}else if(description===""){
  descriptionValid.textContent ="Please write description"
  isValid=false;
}else if(firstTask===""){
  taskValid.textContent ="Please Enter Your first task"
  isValid=false;
}
if (!isValid) {
  return;
}

const userData = {
    projectName,
    description,
    tasks: firstTask
  ? [{
      text: firstTask,
      status: "active"
    }]
  : []
  };
const existingData =
JSON.parse(localStorage.getItem("Project")) || [];
existingData.push(userData);
localStorage.setItem("Project",JSON.stringify(existingData) );
displayProjects();
popupOverlay.style.display = "none";
 inputOne.value = "";
  inputTwo.value = "";
  inputThree.value = "";
});



