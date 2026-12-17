// create empty array for tasks
// create empty array for completed tasks
// create empty array for courses and due dates for selection dropdown

let $tasks = []
let $completedTasks = []
let $courses = []
let $dueDates = []
let $taskId = []

const $statusMessage = document.getElementById('status-message')

const $form = document.getElementById('add-task')

// task objects will be as follows: [{taskTitle: value, dueDate: value, taskType: value, taskID: value(this value will be a randomly generated number)}]

// create formSubmit function that collects the information from the form, stops the form from refreshing the page and adds the information to the tasks array. Then calls displayTasks to update the pages

$form.addEventListener('submit', formSubmit)


    const $formData = new FormData($form)
    const $projectTitle = $formData.get('title')
    const $course = $formData.get('course')
    const $type = $formData.get('type')
    const $dueDate = $formData.get('due')

function formSubmit($event){
    $event.preventDefault();
    $statusMessage.textContent = 'Task Added Successfully'
    $tasks.push($formData)
    console.log($formData)
    console.log($tasks)
    for(const $task of $tasks){
        $taskId = Math.random().toString(36).substr(2)

    }
    updatePage()
}



// create displayTasks function that will get the tasks from saved tasks then calls updatePage

// function displayTasks(){
    // updatePage()
// }


// create storagekey

const $storageKey = "studySmart-user-choices"
// create saveTasks function to save the information from the form to local storage

function saveTasks(){
    const $userContent = {tasks: $tasks}
    try{
        localStorage.setItem($storageKey, JSON.stringify($userContent))
        $statusMessage.textContent += " and saved to local storage."
    }catch(error){
        console.error(error)
        $statusMessage.textContent += " but unable to save to local storage."
    }
}

function loadTasks(){
    try{
        const $savedUserContent = localStorage.getItem($storageKey)
        if ($savedUserContent === null){
            return
        }
        const $userContent = JSON.parse($savedUserContent)
        $tasks = $userContent.tasks
        updatePage()
    }catch(error){
        console.error(error)
    }
}

// create updatePage function that will be called by displayTasks to update the page to display the tasks from information inputted from users

const $toDoTasks = document.querySelector('.to-do')

function updatePage(){

        $toDoTasks.insertAdjacentHTML("beforeend", `
                    <div class="card">
                     <div class="remove-button-container">
                         <button id="remove-button">Remove</button>
                     </div>
                     <img src="./assets/homework-icon.svg" alt="">
                     <div class="card-content">
                         <p class="title">${$projectTitle}</p>
                         <p class="course">${$course}</p>
                         <p class="type">${$type}</p>
                         <p class="due">${$dueDate}</p>
                         <div class="complete-task-button-container">
                             <button id="complete-task-button">Mark as complete</button>
                         </div>
                     </div>
                 </div>`)

}

// updatePage will loop over the saved information from the arrays that will hold information and create a card if it has data, if not it will display a message, if for the selections it will input that data if the arrays include any tasks.

// create click event for toggling tasks to be marked as completed, this will call function toggleTask which gets the taskID and adds that task to the completed task array



// create removeTask that will get the taskID from the button and remove that object from the array then call saveTask function to save this choice and displayTasks function to display the updated page.


// create clearCompleted function that will clear the tasks that are in the completed tasks array, then saveTasks function to save this choice and displayTasks to update the page.
// create clearAll function that will clear all information from all arrays and call saveTasks to save this choice and then call displayTasks to update the page.

const $clearCompletedButton = document.getElementById('clear-completed')
const $clearAllButton = document.getElementById('clear-all')