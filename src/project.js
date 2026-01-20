/**
 * Project Class - Represents a collection of todos
 * Example: "Work", "Personal", "Shopping"
 */

export default class Project {
    /**
     * Constructor - runs when you create a new Project
     * Example: new Project('Work Tasks')
     */
    constructor(name) {
        this.name = name;      // Project name (e.g., "Work")
        this.todos = [];       // Empty array to store todos
    }

    /**
     * Add a todo to this project
     * @param {Todo} todo - A Todo object to add
     */
    addTodo(todo) {
        this.todos.push(todo);
        //console.log(`✅ Added todo "${todo.title}" to ${this.name}`);
    }

    /**
     * Remove a todo by its ID
     * @param {string} todoId - The ID of the todo to remove
     */
    removeTodo(todoId) {
        // Filter keeps all todos EXCEPT the one with matching ID
        this.todos = this.todos.filter(todo => todo.id !== todoId);
        console.log(`🗑️ Removed todo with ID: ${todoId}`);
    }

    /**
     * Get all todos in this project
     * @returns {Array} Array of all todos
     */
    getTodos() {
        return this.todos;
    }

    /**
     * Get a specific todo by ID
     * @param {string} todoId - The ID to search for
     * @returns {Todo|undefined} The todo or undefined if not found
     */
    getTodo(todoId) {
        return this.todos.find(todo => todo.id === todoId);
    }

    /**
     * Count how many todos are in this project
     * @returns {number} Number of todos
     */
    getTodoCount() {
        return this.todos.length;
    }

    /**
     * Get only completed todos
     * @returns {Array} Array of completed todos
     */
    getCompletedTodos() {
        return this.todos.filter(todo => todo.completed);
    }

    /**
     * Get only incomplete (pending) todos
     * @returns {Array} Array of incomplete todos
     */
    getIncompleteTodos() {
        return this.todos.filter(todo => !todo.completed);
    }
}