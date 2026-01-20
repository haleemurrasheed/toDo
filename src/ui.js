// ui.js - Simplified, Modern, Professional
import Todo from './todo.js';

export default class TodoUI {
    constructor(todoApp) {
        this.app = todoApp;
        this.currentProjectName = 'Default';
    }

    init() {
        this.renderAppShell();
        this.cacheElements();
        this.setupListeners();
        this.refresh();
        this.showToast('App ready! Click "Add New Task" to start.', 'info');
    }

    // ========== DOM UTILITIES ==========
    el(id) { return document.getElementById(id); }
    create(tag, className = '') {
        const elem = document.createElement(tag);
        if (className) elem.className = className;
        return elem;
    }

    // ========== RENDERING ==========
    renderAppShell() {
        document.body.innerHTML = `
            <div class="todo-app">
                <header class="app-header">
                    <h1>📝 Todo List</h1>
                    <p>Organize your day, simply.</p>
                </header>
                
                <div class="app-container">
                    <aside class="sidebar">
                        <div class="sidebar-header">
                            <h2>Projects</h2>
                            <button id="add-project-btn" class="btn-small">+</button>
                        </div>
                        <ul id="projects-list"></ul>
                        
                        <!-- Stats -->
                        <div class="stats-bar">
                            <div class="stat-item">
                                <strong id="total-todos">0</strong>
                                <span>Total</span>
                            </div>
                            <div class="stat-item">
                                <strong id="completed-todos">0</strong>
                                <span>Done</span>
                            </div>
                        </div>
                    </aside>

                    <main class="main-content">
                        <div class="main-header">
                            <h2 id="current-project-title">Default</h2>
                            <button id="add-todo-btn" class="btn-primary">Add New Task</button>
                        </div>

                        <div id="todo-form-container" class="modal">
                            <form id="todo-form" class="card">
                                <h3>Add New Task</h3>
                                <div class="form-group">
                                    <input type="text" id="todo-title" placeholder="What needs to be done?" required>
                                </div>
                                <div class="form-group">
                                    <textarea id="todo-description" placeholder="Notes/Description"></textarea>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="todo-due-date">Due Date</label>
                                        <input type="date" id="todo-due-date">
                                    </div>
                                    <div class="form-group">
                                        <label for="todo-priority">Priority</label>
                                        <select id="todo-priority">
                                            <option value="low">Low Priority</option>
                                            <option value="medium" selected>Medium Priority</option>
                                            <option value="high">High Priority</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-actions">
                                    <button type="button" id="cancel-form" class="btn-secondary">Cancel</button>
                                    <button type="submit" class="btn-primary">Save Task</button>
                                </div>
                            </form>
                        </div>

                        <div id="todos-container"></div>
                    </main>
                </div>
            </div>
            
            <!-- Toast Container -->
            <div id="toast-container"></div>
        `;
    }

    cacheElements() {
        this.projectsList = this.el('projects-list');
        this.todoContainer = this.el('todos-container');
        this.projectTitle = this.el('current-project-title');
        this.formContainer = this.el('todo-form-container');
        this.todoForm = this.el('todo-form');
        this.totalTodosEl = this.el('total-todos');
        this.completedTodosEl = this.el('completed-todos');
    }

    refresh() {
        this.renderProjects();
        this.renderTodos();
        this.updateStats();
    }

    renderProjects() {
        this.projectsList.innerHTML = '';
        this.app.projects.forEach(project => {
            const li = this.create('li', `project-item ${project.name === this.currentProjectName ? 'active' : ''}`);
            li.innerHTML = `
                <span>${project.name}</span>
                ${project.name !== 'Default' ? '<button class="delete-project">×</button>' : ''}
            `;
            
            // Project click
            li.querySelector('span').onclick = () => {
                this.currentProjectName = project.name;
                this.refresh();
                this.showToast(`Switched to ${project.name}`, 'info');
            };
            
            // Delete project button
            const deleteBtn = li.querySelector('.delete-project');
            if (deleteBtn) {
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    this.deleteProject(project.name);
                };
            }
            
            this.projectsList.appendChild(li);
        });
    }

    renderTodos() {
        this.todoContainer.innerHTML = '';
        const project = this.app.getProject(this.currentProjectName);
        this.projectTitle.textContent = project.name;
        
        if (!project || project.getTodos().length === 0) {
            this.todoContainer.innerHTML = '<p class="empty-msg">No tasks here yet! Click "Add New Task" to get started.</p>';
            return;
        }
        
        project.getTodos().forEach(todo => {
            const card = this.create('div', `todo-card priority-${todo.priority} ${todo.completed ? 'completed' : ''}`);
            card.innerHTML = `
                <div class="todo-main">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''}>
                    <div class="todo-text">
                        <span class="title">${todo.title}</span>
                        <span class="date">${todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : 'No date'}</span>
                    </div>
                </div>
                <div class="todo-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
            
            // Checkbox toggle
            const checkbox = card.querySelector('input[type="checkbox"]');
            checkbox.onchange = () => {
                todo.toggleComplete();
                this.app.saveToStorage();
                this.refresh();
                this.showToast(`Task ${todo.completed ? 'completed' : 'marked pending'}`, 'success');
            };
            
            // Delete button
            card.querySelector('.delete-btn').onclick = () => {
                this.deleteTodo(todo.id);
            };
            
            // Edit button
            card.querySelector('.edit-btn').onclick = () => {
                this.editTodo(todo);
            };
            
            this.todoContainer.appendChild(card);
        });
    }

    updateStats() {
        const allTodos = this.app.getAllTodos();
        const completed = this.app.getTodosByStatus(true).length;
        
        this.totalTodosEl.textContent = allTodos.length;
        this.completedTodosEl.textContent = completed;
    }

    // ========== EVENT HANDLERS ==========
    setupListeners() {
        // Add todo button
        this.el('add-todo-btn').onclick = () => {
            this.formContainer.classList.add('show');
            this.el('todo-title').focus();
        };
        
        // Cancel form button
        this.el('cancel-form').onclick = () => {
            this.hideForm();
        };
        
        // Add project button
        this.el('add-project-btn').onclick = () => {
            this.addProject();
        };
        
        // Form submission
        this.todoForm.onsubmit = (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        };
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape to close modal
            if (e.key === 'Escape' && this.formContainer.classList.contains('show')) {
                this.hideForm();
            }
            // Ctrl/Cmd + N to add new todo
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                this.formContainer.classList.add('show');
                this.el('todo-title').focus();
            }
            // Ctrl/Cmd + P to add new project
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                e.preventDefault();
                this.addProject();
            }
        });
        
        // Close modal when clicking outside
        this.formContainer.onclick = (e) => {
            if (e.target === this.formContainer) {
                this.hideForm();
            }
        };
    }

    // ========== FORM HANDLING ==========
    hideForm() {
        this.formContainer.classList.remove('show');
        this.todoForm.reset();
    }

    handleFormSubmit() {
        const title = this.el('todo-title').value.trim();
        const description = this.el('todo-description').value.trim();
        const dueDate = this.el('todo-due-date').value;
        const priority = this.el('todo-priority').value;
        
        // Validation
        if (!title) {
            this.showToast('Title is required!', 'error');
            this.el('todo-title').focus();
            return;
        }
        
        const project = this.app.getProject(this.currentProjectName);
        if (!project) {
            this.showToast('Project not found!', 'error');
            return;
        }
        
        const newTodo = new Todo(
            title,
            description,
            dueDate,
            priority,
            '',
            this.currentProjectName
        );
        
        project.addTodo(newTodo);
        this.app.saveToStorage();
        
        this.hideForm();
        this.refresh();
        this.showToast('Task added successfully!', 'success');
    }

    // ========== PROJECT MANAGEMENT ==========
    addProject() {
        const name = prompt("Enter project name:");
        if (!name || name.trim() === '') return;
        
        const projectName = name.trim();
        try {
            this.app.addProject(projectName);
            this.currentProjectName = projectName;
            this.refresh();
            this.showToast(`Project "${projectName}" created!`, 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }

    deleteProject(projectName) {
        if (projectName === 'Default') {
            this.showToast('Cannot delete the Default project', 'error');
            return;
        }
        
        const confirmed = confirm(`Delete project "${projectName}" and all its tasks?`);
        if (!confirmed) return;
        
        try {
            this.app.removeProject(projectName);
            
            // If we deleted the current project, switch to Default
            if (this.currentProjectName === projectName) {
                this.currentProjectName = 'Default';
            }
            
            this.refresh();
            this.showToast(`Project "${projectName}" deleted`, 'info');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }

    // ========== TODO MANAGEMENT ==========
    deleteTodo(todoId) {
        const confirmed = confirm('Delete this task?');
        if (!confirmed) return;
        
        const project = this.app.getProject(this.currentProjectName);
        project.removeTodo(todoId);
        this.app.saveToStorage();
        this.refresh();
        this.showToast('Task deleted', 'info');
    }

    editTodo(todo) {
        const newTitle = prompt('Edit task title:', todo.title);
        if (newTitle === null || newTitle.trim() === '') return;
        
        todo.title = newTitle.trim();
        this.app.saveToStorage();
        this.refresh();
        this.showToast('Task updated', 'success');
    }

    // ========== UTILITIES ==========
    showToast(message, type = 'info') {
        const toastContainer = this.el('toast-container') || document.createElement('div');
        toastContainer.id = 'toast-container';
        if (!toastContainer.parentNode) {
            document.body.appendChild(toastContainer);
        }
        
        const toast = this.create('div', `toast ${type}`);
        toast.innerHTML = `
            <span>${message}</span>
            <button class="toast-close" style="background:none;border:none;color:inherit;cursor:pointer;font-size:1.2rem;">×</button>
        `;
        
        toast.querySelector('.toast-close').onclick = () => toast.remove();
        
        toastContainer.appendChild(toast);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(100%)';
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    }
}