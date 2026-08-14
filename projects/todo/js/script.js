// =========================================
// 1. Elements
// =========================================
const taskInput = document.getElementById('taskInput');
const taskPriority = document.getElementById('taskPriority');
const addBtn = document.getElementById('addBtn');
const taskStack = document.getElementById('taskStack');
const emptyState = document.getElementById('emptyState');
const counter = document.getElementById('counter');
const clearDoneBtn = document.getElementById('clearDone');
const filterBtns = document.querySelectorAll('.filter-btn');

// =========================================
// 2. State
// =========================================
// Each task: { id, text, priority, done }
let tasks = [];
let currentFilter = 'all';

// =========================================
// 3. Storage
// =========================================
function loadTasks() {
  const saved = localStorage.getItem('daily-stack-tasks');
  if (saved) {
    try {
      tasks = JSON.parse(saved);
    } catch (e) {
      tasks = [];
    }
  }
}

function saveTasks() {
  localStorage.setItem('daily-stack-tasks', JSON.stringify(tasks));
}

// =========================================
// 4. Task Actions
// =========================================
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.unshift({
    id: Date.now(),
    text: text,
    priority: taskPriority.value,
    done: false
  });

  taskInput.value = '';
  saveTasks();
  render();
}

function toggleDone(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function clearDone() {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
}

// =========================================
// 5. Render
// =========================================
function render() {
  let visibleTasks = tasks;
  if (currentFilter === 'active') visibleTasks = tasks.filter(t => !t.done);
  if (currentFilter === 'done') visibleTasks = tasks.filter(t => t.done);

  taskStack.innerHTML = '';

  visibleTasks.forEach(task => {
    const card = document.createElement('div');
    card.className = `task-card ${task.priority === 'high' ? 'high' : ''} ${task.done ? 'done' : ''}`;

    card.innerHTML = `
      <div class="task-check">${task.done ? '✓' : ''}</div>
      <span class="task-text">${escapeHtml(task.text)}</span>
      <span class="done-stamp">DONE</span>
      <button class="task-del" title="Delete">✕</button>
    `;

    card.querySelector('.task-check').addEventListener('click', () => toggleDone(task.id));
    card.querySelector('.task-del').addEventListener('click', () => deleteTask(task.id));

    taskStack.appendChild(card);
  });

  emptyState.classList.toggle('show', visibleTasks.length === 0);

  const remaining = tasks.filter(t => !t.done).length;
  counter.textContent = `${remaining} tasks remaining`;
}

// =========================================
// 6. Helpers
// =========================================
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// =========================================
// 7. Events
// =========================================
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});
clearDoneBtn.addEventListener('click', clearDone);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// =========================================
// 8. Init
// =========================================
loadTasks();
render();