const API = "http://localhost:8080/todos";

function load() {
    fetch(API)
    .then(r => r.json())
    .then(data => {
        let html = "";

        data.forEach(t => {

            let taskText = t.task ? t.task : "";

            html += `
            <div class="task">
                <label>
                    <input type="checkbox" ${t.completed ? "checked" : ""} 
                    onchange="toggle(${t.id}, this.checked)">
                    
                    <span class="${t.completed ? 'completed' : ''}">
                        ${taskText}
                    </span>
                </label>

                <button class="delete" onclick="del(${t.id})">X</button>
            </div>
            `;
        });

        document.getElementById("list").innerHTML = html;
    });
}

function add() {
    let taskInput = document.getElementById("task");
    let task = taskInput.value.trim();

    // ❗ prevent empty task
    if (task === "") {
        alert("Please enter a task");
        return;
    }

    fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            task: task,
            completed: false
        })
    })
    .then(() => {
        taskInput.value = "";   // clear input
        load();                 // reload list
    });
}

function del(id) {
    fetch(API + "/" + id, {method: "DELETE"})
    .then(load);
}

function toggle(id, completed) {

    // first get old task data
    fetch(API)
    .then(r => r.json())
    .then(data => {
        let todo = data.find(t => t.id === id);

        fetch(API + "/" + id, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                task: todo.task,          // keep task SAME
                completed: completed      // update only checkbox
            })
        }).then(load);
    });
}

load();
document.getElementById("task").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        add();
    }
});