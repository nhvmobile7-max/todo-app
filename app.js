// app.js

// Escape HTML to prevent XSS attacks
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Todo application class
class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.render();
        this.setupEventListeners();
        this.updateStats();
    }

    loadTodos() {
        return JSON.parse(localStorage.getItem('todos')) || [];
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    render() {
        const todoList = document.getElementById('todo-list');
        todoList.innerHTML = '';
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="app.toggleComplete(${index})">
                ${escapeHtml(todo.text)}
                <button onclick="app.editTodo(${index})">Edit</button>
                <button onclick="app.deleteTodo(${index})">Delete</button>
            `;
            todoList.appendChild(li);
        });
    }

    addTodo(text) {
        this.todos.push({ text, completed: false });
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    deleteTodo(index) {
        if (confirm('Are you sure you want to delete this todo?')) {
            this.todos.splice(index, 1);
            this.saveTodos();
            this.render();
            this.updateStats();
        }
    }

    editTodo(index) {
        const newText = prompt('Edit todo:', this.todos[index].text);
        if (newText) {
            this.todos[index].text = newText;
            this.saveTodos();
            this.render();
            this.updateStats();
        }
    }

    toggleComplete(index) {
        this.todos[index].completed = !this.todos[index].completed;
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    filterTodos(view) {
        const filteredTodos = this.todos.filter(todo => {
            if (view === 'active') return !todo.completed;
            if (view === 'completed') return todo.completed;
            return true; // all
        });
        this.render(filteredTodos);
    }

    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    clearAll() {
        this.todos = [];
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const pending = total - completed;
        document.getElementById('stats').innerText = `Total: ${total}, Completed: ${completed}, Pending: ${pending}`;
    }

    setupEventListeners() {
        document.getElementById('add-todo-btn').addEventListener('click', () => {
            const todoInput = document.getElementById('todo-input');
            const text = todoInput.value.trim();
            if (text) {
                this.addTodo(text);
                todoInput.value = '';
            }
        });

        document.getElementById('todo-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('add-todo-btn').click();
            }
        });

        document.getElementById('clear-completed-btn').addEventListener('click', () => this.clearCompleted());
        document.getElementById('clear-all-btn').addEventListener('click', () => this.clearAll());
    }
}

const app = new TodoApp();