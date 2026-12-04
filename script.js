// create empty array for to do tasks

// task objects will be as follows: [{taskTitle: value, dueDate: value, taskType: value, taskID: value(this value will be a randomly generated number)}]

// create empty array for completed tasks
// create empty array for courses and due dates for selection dropdown
// create formSubmit function that collects the information from the form, stops the form from refreshing the page and adds the information to the to do array. Then calls displayTasks to update the page.s
// create storagekey
// create displayTasks function that will get the tasks from saved tasks then calls updatePage
// create saveTasks function to save the information from the form to local storage
// create updatePage function that will be called by displayTasks to update the page to display the tasks from information inputted from users
// updatePage will loop over the saved information from the arrays that will hold information and create a card if it has data, if not it will display a message, if for the selections it will input that data if the arrays include any tasks.
// create click event for toggling tasks to be marked as completed, this will call function toggleTask which gets the taskID and adds that task to the completed task array
// create removeTask that will get the taskID from the button and remove that object from the array then call saveTask function to save this choice and displayTasks function to display the updated page.
// create clearCompleted function that will clear the tasks that are in the completed tasks array, then saveTasks function to save this choice and displayTasks to update the page.
// create clearAll function that will clear all information from all arrays and call saveTasks to save this choice and then call displayTasks to update the page.
