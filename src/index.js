/**
 * index.js - The STARTING POINT of the application
 * 
 * This file runs first and sets everything up.
 * Think of it as the "main()" function in other languages.
 */

import TodoApp from './app.js';
import TodoUI from './ui.js';
import Todo from './todo.js';     // ✅ FIXED: Import Todo!
import './style.css';             // Import CSS so webpack includes it

// ==========================================
// START THE APP
// ==========================================

//console.log('🚀 Starting Todo App...');

// Step 1: Create the app (the brain)
const app = new TodoApp();

// Step 2: Create the UI (the display)
const ui = new TodoUI(app);

// Step 3: Wait for the page to fully load
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM loaded, initializing UI...');
    
    // Initialize the UI
    ui.init();
    
    // ==========================================
    // ADD SAMPLE DATA (Optional - for first-time users)
    // ==========================================
    
    const defaultProject = app.getProject('Default');
    
    // Only add sample todos if the project is empty
    if (defaultProject && defaultProject.getTodos().length === 0) {
        console.log('📝 Adding sample todos...');
        
        // Create sample todos
        const sampleTodos = [
            new Todo(
                'Complete Odin Project',
                'Finish the Todo List project with localStorage',
                '2026-01-31',
                'high',
                'Focus on understanding classes and modules',
                'Default'
            ),
            new Todo(
                'Learn Webpack',
                'Understand how module bundling works',
                '2026-01-20',
                'medium',
                'Watch tutorial videos and read documentation',
                'Default'
            ),
            new Todo(
                'Practice JavaScript Daily',
                'Do coding exercises every day',
                '2026-01-15',
                'low',
                'Use platforms like Codewars or LeetCode',
                'Default'
            )
        ];
        
        // Add each sample todo to the project
        sampleTodos.forEach(todo => {
            defaultProject.addTodo(todo);
        });
        
        // Save to localStorage
        app.saveToStorage();
        
        // Refresh the display to show new todos
        ui.renderTodos();
        
        //console.log('✅ Sample todos added!');
    }
    
    // ==========================================
    // LOG STATUS
    // ==========================================
    
    console.log('✅ Todo App is ready!');
    console.log('📊 Current state:', {
        projects: app.projects.length,
        todos: app.getAllTodos().length,
        storage: localStorage.getItem('todoAppData') ? 'Working ✓' : 'Empty'
    });
});

