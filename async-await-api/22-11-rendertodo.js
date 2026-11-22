let storage = JSON.parse(localStorage.getItem("list")) || []

if (storage.length === 0) {
    fetch("https://jsonplaceholder.typicode.com/users/3/todos")
        .then(response => response.json())
        .then(data => {
            storage = data
            localStorage.setItem("list", JSON.stringify(storage))

            todo();
        })
        .catch(error => console.log(error))

}
else {
    todo();
}
function todo() {
    storage = JSON.parse(localStorage.getItem("list"))
    let ul = document.createElement("ul")
    storage.forEach(element => {
        let li = document.createElement("li")
        let div = document.createElement("div")

        let span1 = document.createElement("span")
        span1.innerHTML = element.userId

        let span = document.createElement("span")
        span.innerHTML = element.id
        span.style.backgroundColor = "pink"

        let span2 = document.createElement("span")
        span2.innerHTML = element.title;
        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "delete";

        deleteBtn.addEventListener("click", () => {
            storage = storage.filter(item => item.id !== element.id);

            localStorage.setItem("list", JSON.stringify(storage));

            li.remove();
        });

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.textContent = "edit";

        editBtn.addEventListener("click", function () {

            let newTask = prompt("Edit your task:", span2.textContent);

            if (newTask !== null && newTask.trim() !== "") {

                span2.textContent = newTask.trim();

                element.title = newTask.trim();

                localStorage.setItem("list", JSON.stringify(storage));
            }
        });


        div.appendChild(span1)
        div.appendChild(span)
        div.appendChild(span2)
        li.appendChild(deleteBtn)
        li.appendChild(editBtn)
        li.appendChild(div)
        ul.appendChild(li)

    })
    document.body.appendChild(ul)

}