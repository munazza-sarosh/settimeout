function dragstartHandler (ev) {
  ev.dataTransfer.setData('text', ev.target.id)
}
function dragstartHandler2 (ev) {
  ev.dataTransfer.setData('abc', ev.target.id)
}
function dragoverHandler (ev) {
  ev.preventDefault()
}

function dropHandler (ev) {
  ev.preventDefault()
  const data = ev.dataTransfer.getData('text')
  ev.target.appendChild(document.getElementById(data))
}

function dropHandler2 (event) {
  event.preventDefault()
  const data = event.dataTransfer.getData('abc')
  event.target.appendChild(document.getElementById(data))
}

// two
function drophandler(event){
  event.preventDefault()
  const Data = event.dataTransfer.getData('cheetah')
  event.target.appendChild(document.getElementById(Data))
}
function dragover(event){
  event.preventDefault()
}
function dragstart(event){
  event.dataTransfer.setData('cheetah',event.target.id)
}