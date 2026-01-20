/**
 * Todo Class - Represents a single task
 * Think of this as a blueprint for creating todos.
 * Every todo has: title, description, date, priority, notes, and completion status
 */

export default class Todo {
    /**
     * Example: new Todo('Buy milk', 'From store', '2026-01-10', 'high')
     */
    constructor(title, description, dueDate, priority, notes = '', project = 'Default') {
        this.title = title;               
        this.description = description;   
        this.dueDate = dueDate;          
        this.priority = priority;         
        this.notes = notes;              
        this.project = project;          
        this.completed = false;          // Start as not completed
        this.id = Date.now().toString(); // Unique ID (timestamp)
    }

    /**
     * Toggle between completed and not completed
     */
    toggleComplete() {
        this.completed = !this.completed;
    }

    /**
     * Change the priority of this todo
     * @param {string} newPriority - 'low', 'medium', or 'high'
     */
    updatePriority(newPriority) {
        this.priority = newPriority;
    }

    /**
     * Update all todo details at once
     */
    updateTodo({ title, description, dueDate, priority, notes }) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
    }
}