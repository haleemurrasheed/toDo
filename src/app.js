import Project from './project.js';
import Todo from './todo.js';

/**
 * TodoApp - The BRAIN of the application
 * 
 * This class manages:
 * - All projects
 * - Saving to localStorage
 * - Loading from localStorage
 * - Business logic (adding, removing, etc.)
 */

export default class TodoApp {
    constructor() {
        //console.log('🚀 Starting TodoApp...');
        
        this.projects = [];  // Array to hold all projects
        
        // Try to load saved data from localStorage
        this.loadFromStorage();
        
        // If no projects exist, create a default one
        if (this.projects.length === 0) {
            //console.log('📁 Creating default project...');
            this.addProject('Default');
        }
        
        //console.log('✅ TodoApp initialized!');
    }

    // ==========================================
    // PROJECT MANAGEMENT METHODS
    // ==========================================

    /**
     * Add a new project
     * @param {string} projectName - Name of the new project
     * @returns {Project} The newly created project
     */
    addProject(projectName) {
        // Check if project with this name already exists
        if (this.getProject(projectName)) {
            throw new Error(`Project "${projectName}" already exists!`);
        }
        
        //console.log(`📁 Creating project: ${projectName}`);
        const newProject = new Project(projectName);
        this.projects.push(newProject);
        
        // Save to localStorage immediately
        this.saveToStorage();
        
        return newProject;
    }

    /**
     * Remove a project by name
     * @param {string} projectName - Name of project to remove
     */
    removeProject(projectName) {
        // Don't allow deleting the last project
        if (this.projects.length <= 1) {
            throw new Error('Cannot delete the last project!');
        }
        
        //console.log(`🗑️ Deleting project: ${projectName}`);
        
        // Keep all projects EXCEPT the one we want to delete
        this.projects = this.projects.filter(
            project => project.name !== projectName
        );
        
        this.saveToStorage();
    }

    /**
     * Get a project by its name
     * @param {string} projectName - Name to search for
     * @returns {Project|undefined} The project or undefined
     */
    getProject(projectName) {
        return this.projects.find(project => project.name === projectName);
    }

    // ==========================================
    // TODO QUERY METHODS
    // ==========================================

    /**
     * Get ALL todos from ALL projects combined
     * @returns {Array} All todos
     */
    getAllTodos() {
        // flatMap flattens nested arrays into one array
        return this.projects.flatMap(project => project.getTodos());
    }

    /**
     * Get todos by completion status
     * @param {boolean} completed - true for completed, false for pending
     * @returns {Array} Filtered todos
     */
    getTodosByStatus(completed = false) {
        return this.getAllTodos().filter(todo => todo.completed === completed);
    }

    /**
     * Get todos by priority
     * @param {string} priority - 'low', 'medium', or 'high'
     * @returns {Array} Todos with matching priority
     */
    getTodosByPriority(priority) {
        return this.getAllTodos().filter(todo => todo.priority === priority);
    }

    // ==========================================
    // LOCALSTORAGE METHODS
    // ==========================================

    /**
     * Save all projects and todos to localStorage
     * 
     * How it works:
     * 1. Convert projects and todos to plain objects (remove methods)
     * 2. Convert to JSON string
     * 3. Save to localStorage
     */
    saveToStorage() {
        console.log('💾 Saving to localStorage...');
        
        try {
            // Create a simple data structure to save
            const dataToSave = this.projects.map(project => ({
                name: project.name,
                todos: project.getTodos().map(todo => ({
                    id: todo.id,
                    title: todo.title,
                    description: todo.description,
                    dueDate: todo.dueDate,
                    priority: todo.priority,
                    notes: todo.notes,
                    completed: todo.completed,
                    project: todo.project
                }))
            }));
            
            // Convert to JSON and save
            localStorage.setItem('todoAppData', JSON.stringify(dataToSave));
            //console.log('✅ Saved successfully!');
            
        } catch (error) {
            console.error('❌ Failed to save:', error);
        }
    }

    /**
     * Load projects and todos from localStorage
     * 
     * How it works:
     * 1. Get JSON string from localStorage
     * 2. Parse JSON back to objects
     * 3. Recreate Project and Todo objects (with their methods)
     */
    loadFromStorage() {
        //console.log('📂 Loading from localStorage...');
        
        const savedData = localStorage.getItem('todoAppData');
        
        // If nothing saved, just return
        if (!savedData) {
            //console.log('ℹ️ No saved data found');
            return;
        }
        
        try {
            // Parse the JSON string
            const parsedData = JSON.parse(savedData);
            
            // Recreate Project and Todo objects
            this.projects = parsedData.map(projectData => {
                // Create a new Project object
                const project = new Project(projectData.name);
                
                // Add all todos to this project
                projectData.todos.forEach(todoData => {
                    const todo = new Todo(
                        todoData.title,
                        todoData.description,
                        todoData.dueDate,
                        todoData.priority,
                        todoData.notes,
                        todoData.project
                    );
                    
                    // Restore ID and completed status
                    todo.id = todoData.id;
                    todo.completed = todoData.completed;
                    
                    project.addTodo(todo);
                });
                
                return project;
            });
            
            //console.log('✅ Loaded successfully!');
            //console.log(`📊 Projects: ${this.projects.length}, Todos: ${this.getAllTodos().length}`);
            
        } catch (error) {
            console.error('❌ Failed to load:', error);
            this.projects = [];
        }
    }

    /**
     * Clear all data from localStorage (useful for testing)
     */
    clearStorage() {
        localStorage.removeItem('todoAppData');
        //console.log('🗑️ Storage cleared!');
    }
}