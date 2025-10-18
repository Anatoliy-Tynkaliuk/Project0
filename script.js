const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
const todoInput = document.getElementById('todo-input')

let totalCount = 0
let uncheckedCount = 0

function newTodo() {
  const todoText = todoInput.value.trim()
  if (!todoText) return

  const li = document.createElement('li')
  li.className = classNames.TODO_ITEM

  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.className = classNames.TODO_CHECKBOX
  checkbox.addEventListener('change', updateUncheckedCount)

  const span = document.createElement('span')
  span.className = classNames.TODO_TEXT
  span.innerText = todoText

  const deleteBtn = document.createElement('button')
  deleteBtn.innerText = '✖'
  deleteBtn.className = classNames.TODO_DELETE
  deleteBtn.addEventListener('click', function () {
    if (!checkbox.checked) uncheckedCount--
    totalCount--
    li.remove()
    renderCounts()
  })

  li.appendChild(checkbox)
  li.appendChild(span)
  li.appendChild(deleteBtn)

  list.appendChild(li)

  totalCount++
  uncheckedCount++
  renderCounts()
  todoInput.value = '' 
}

function updateUncheckedCount(e) {
  if (e.target.checked) {
    uncheckedCount--
  } else {
    uncheckedCount++
  }
  renderCounts()
}

function renderCounts() {
  itemCountSpan.innerText = totalCount
  uncheckedCountSpan.innerText = uncheckedCount
}
