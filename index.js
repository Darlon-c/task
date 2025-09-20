const button = document.querySelector('.button-task')
const input = document.querySelector('.input-task')
const listCompleted = document.querySelector('.list-task')

let myTask = []



function addNewTask() {

    if(input.value === '') {
        alert("Cadastre uma tarefa")
        return
    }

    myTask.push({
        task:input.value,
        finish: false
    })    

    input.value = ''

    showTask()
}

function showTask() {
    let newLi = ''
    myTask.forEach((item, index) => {
        newLi = newLi + `
            <li class="task ${item.finish && "done"}">
                <img  " src="img/checked.png" alt="checked" onclick="finishTask(${index})">
                <p>${item.task}</p>
                <img src="img/trash.png" alt="trash" onclick="deleteItem(${index})">
            </li>
     `
    })

    listCompleted.innerHTML = newLi


    localStorage.setItem('task', JSON.stringify(myTask))

}

function finishTask(index) {
    myTask[index].finish = !myTask[index].finish

    showTask()
}

function deleteItem(index) {
    myTask.splice(index, 1)

    showTask()
}

function reloadList() {
    const tasksLocalStorage = localStorage.getItem('task')

    if(tasksLocalStorage) {
        myTask = JSON.parse(tasksLocalStorage)
    }

    

    showTask()
}

reloadList()
button.addEventListener('click', addNewTask)





















