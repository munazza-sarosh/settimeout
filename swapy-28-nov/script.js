// container
const container = document.createElement("div")
container.className = "container"

// one
const one = document.createElement("div")
one.className = "one"
one.setAttribute("data-swapy-slot", "one")

const box1 = document.createElement("div")
box1.className = "box1"
box1.setAttribute("data-swapy-item", "box1")
one.appendChild(box1)
// two
const two = document.createElement("div")
two.className = "two"
two.setAttribute("data-swapy-slot", "two")

const box2 = document.createElement("div")
box2.className = "box2"
box2.setAttribute("data-swapy-item", "box2")
two.appendChild(box2)


// three
const three = document.createElement("div")
three.className = "three"
three.setAttribute("data-swapy-slot", "three")

const box3 = document.createElement("div")
box3.className = "box3"
box3.setAttribute("data-swapy-item", "box3")
three.appendChild(box3)
// four
const four = document.createElement("div")
four.className = "four"
four.setAttribute("data-swapy-slot", "four")

const box4 = document.createElement("div")
box4.className = "box4"
box4.setAttribute("data-swapy-item", "box4")
four.appendChild(box4)

container.appendChild(one)
container.appendChild(two)
container.appendChild(three)
container.appendChild(four)
document.body.appendChild(container)

const swapy = Swapy.createSwapy(container, {
  swapMode: 'drop'
});
