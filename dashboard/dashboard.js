// Productivity Dashboard - Complete Functionality
class ProductivityDashboard {
    constructor() {
        this.currentModule = null;
        this.modules = {
            todo: new TodoModule(),
            planner: new PlannerModule(),
            motivation: new MotivationModule(),
            pomodoro: new PomodoroModule(),
            goals: new GoalsModule()
        };
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupTimeDisplay();
        this.loadSavedData();
        this.updateDashboardStats();
    }

    setupNavigation() {
        // Card click handlers
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', () => {
                const moduleType = card.dataset.module;
                this.openModule(moduleType);
            });
        });

        // Back button handlers
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.target;
                this.closeModule(target);
            });
        });
    }

    setupTimeDisplay() {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            });
            const dateString = now.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });
            
            const timeElement = document.getElementById('currentTime');
            if (timeElement) {
                timeElement.innerHTML = `<i class="ri-time-line"></i> ${dateString} • ${timeString}`;
            }
        };

        updateTime();
        setInterval(updateTime, 1000);
    }

    openModule(moduleType) {
        if (this.currentModule) {
            this.closeModule(this.currentModule);
        }

        const panel = document.getElementById(`${moduleType}Panel`);
        if (panel) {
            panel.style.display = 'block';
            this.currentModule = moduleType;
            
            // Initialize module
            if (this.modules[moduleType]) {
                this.modules[moduleType].init();
            }
        }
    }

    closeModule(moduleType) {
        const panel = document.getElementById(`${moduleType}Panel`);
        if (panel) {
            panel.style.display = 'none';
        }
        
        if (this.currentModule === moduleType) {
            this.currentModule = null;
        }
        
        this.updateDashboardStats();
        this.saveData();
    }

    updateDashboardStats() {
        // Update todo stats
        const todoStats = this.modules.todo.getStats();
        document.getElementById('todoCompleted').textContent = todoStats.completed;
        document.getElementById('todoPending').textContent = todoStats.pending;

        // Update planner stats
        const plannerStats = this.modules.planner.getStats();
        document.getElementById('plannerEvents').textContent = plannerStats.events;

        // Update goals progress
        const goalsStats = this.modules.goals.getStats();
        document.getElementById('goalsProgress').textContent = `${goalsStats.progress}%`;
    }

    saveData() {
        const data = {};
        Object.keys(this.modules).forEach(key => {
            data[key] = this.modules[key].getData();
        });
        localStorage.setItem('dashboardData', JSON.stringify(data));
    }

    loadSavedData() {
        const savedData = localStorage.getItem('dashboardData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(key => {
                    if (this.modules[key]) {
                        this.modules[key].loadData(data[key]);
                    }
                });
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    }
}

// Todo List Module
class TodoModule {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
    }

    init() {
        this.setupEventListeners();
        this.renderTodos();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('addTodoBtn');
        const input = document.getElementById('todoInput');
        
        if (addBtn && input) {
            addBtn.addEventListener('click', () => this.addTodo());
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addTodo();
            });
        }

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderTodos();
            });
        });
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (text) {
            const todo = {
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            this.todos.unshift(todo);
            input.value = '';
            this.renderTodos();
        }
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.renderTodos();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.renderTodos();
    }

    renderTodos() {
        const container = document.getElementById('todoList');
        if (!container) return;

        const filteredTodos = this.getFilteredTodos();
        
        container.innerHTML = filteredTodos.map(todo => `
            <div class="todo-item ${todo.completed ? 'completed' : ''}">
                <input type="checkbox" class="todo-checkbox" 
                       ${todo.completed ? 'checked' : ''} 
                       onchange="dashboard.modules.todo.toggleTodo(${todo.id})">
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button class="todo-delete" onclick="dashboard.modules.todo.deleteTodo(${todo.id})">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `).join('');
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    getStats() {
        return {
            completed: this.todos.filter(t => t.completed).length,
            pending: this.todos.filter(t => !t.completed).length
        };
    }

    getData() {
        return this.todos;
    }

    loadData(data) {
        this.todos = data || [];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Daily Planner Module
class PlannerModule {
    constructor() {
        this.events = [];
    }

    init() {
        this.setupEventListeners();
        this.renderEvents();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('addEventBtn');
        const timeInput = document.getElementById('eventTime');
        const titleInput = document.getElementById('eventTitle');
        
        if (addBtn && timeInput && titleInput) {
            addBtn.addEventListener('click', () => this.addEvent());
            titleInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addEvent();
            });
        }
    }

    addEvent() {
        const timeInput = document.getElementById('eventTime');
        const titleInput = document.getElementById('eventTitle');
        
        const time = timeInput.value;
        const title = titleInput.value.trim();
        
        if (time && title) {
            const event = {
                id: Date.now(),
                time: time,
                title: title,
                createdAt: new Date().toISOString()
            };
            
            this.events.push(event);
            this.events.sort((a, b) => a.time.localeCompare(b.time));
            
            timeInput.value = '';
            titleInput.value = '';
            this.renderEvents();
        }
    }

    deleteEvent(id) {
        this.events = this.events.filter(e => e.id !== id);
        this.renderEvents();
    }

    renderEvents() {
        const container = document.getElementById('plannerTimeline');
        if (!container) return;

        if (this.events.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No events scheduled yet. Add your first event!</p>';
            return;
        }

        container.innerHTML = this.events.map(event => `
            <div class="planner-event">
                <span class="event-time">${event.time}</span>
                <span class="event-title">${this.escapeHtml(event.title)}</span>
                <button class="event-delete" onclick="dashboard.modules.planner.deleteEvent(${event.id})">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `).join('');
    }

    getStats() {
        return {
            events: this.events.length
        };
    }

    getData() {
        return this.events;
    }

    loadData(data) {
        this.events = data || [];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Motivation Module
class MotivationModule {
    constructor() {
        this.quotes = [
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
            { text: "Life is 10% what happens to you and 90% how you react to it.", author: "Charles R. Swindoll" },
            { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
            { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
            { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
            { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
            { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
            { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
            { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
            { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
            { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
            { text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
            { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" }
        ];
        this.currentQuoteIndex = 0;
    }

    init() {
        this.setupEventListeners();
        this.showRandomQuote();
    }

    setupEventListeners() {
        const refreshBtn = document.getElementById('refreshQuoteBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.showRandomQuote());
        }
    }

    showRandomQuote() {
        const randomIndex = Math.floor(Math.random() * this.quotes.length);
        this.currentQuoteIndex = randomIndex;
        this.renderQuote();
    }

    renderQuote() {
        const quote = this.quotes[this.currentQuoteIndex];
        const textElement = document.getElementById('quoteText');
        const authorElement = document.getElementById('quoteAuthor');
        
        if (textElement && authorElement) {
            textElement.textContent = `"${quote.text}"`;
            authorElement.textContent = `— ${quote.author}`;
        }
    }

    getData() {
        return { currentQuoteIndex: this.currentQuoteIndex };
    }

    loadData(data) {
        if (data && data.currentQuoteIndex !== undefined) {
            this.currentQuoteIndex = data.currentQuoteIndex;
            this.renderQuote();
        }
    }
}

// Pomodoro Timer Module
class PomodoroModule {
    constructor() {
        this.timer = null;
        this.timeLeft = 25 * 60; // 25 minutes in seconds
        this.isRunning = false;
        this.isBreak = false;
        this.focusTime = 25;
        this.breakTime = 5;
    }

    init() {
        this.setupEventListeners();
        this.updateDisplay();
    }

    setupEventListeners() {
        const startBtn = document.getElementById('startTimerBtn');
        const pauseBtn = document.getElementById('pauseTimerBtn');
        const resetBtn = document.getElementById('resetTimerBtn');
        const focusInput = document.getElementById('focusTime');
        const breakInput = document.getElementById('breakTime');
        
        if (startBtn) startBtn.addEventListener('click', () => this.start());
        if (pauseBtn) pauseBtn.addEventListener('click', () => this.pause());
        if (resetBtn) resetBtn.addEventListener('click', () => this.reset());
        
        if (focusInput) {
            focusInput.addEventListener('change', () => {
                this.focusTime = parseInt(focusInput.value) || 25;
                if (!this.isRunning) {
                    this.timeLeft = this.focusTime * 60;
                    this.updateDisplay();
                }
            });
        }
        
        if (breakInput) {
            breakInput.addEventListener('change', () => {
                this.breakTime = parseInt(breakInput.value) || 5;
            });
        }
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.timer = setInterval(() => this.tick(), 1000);
        }
    }

    pause() {
        this.isRunning = false;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    reset() {
        this.pause();
        this.isBreak = false;
        this.timeLeft = this.focusTime * 60;
        this.updateDisplay();
    }

    tick() {
        this.timeLeft--;
        
        if (this.timeLeft <= 0) {
            this.completeSession();
        }
        
        this.updateDisplay();
    }

    completeSession() {
        this.pause();
        
        // Play notification sound (using Web Audio API)
        this.playNotificationSound();
        
        // Switch between focus and break
        if (!this.isBreak) {
            this.isBreak = true;
            this.timeLeft = this.breakTime * 60;
            this.showNotification('Break Time!', 'Time for a well-deserved break!');
        } else {
            this.isBreak = false;
            this.timeLeft = this.focusTime * 60;
            this.showNotification('Focus Time!', 'Ready to get back to work?');
        }
        
        this.updateDisplay();
    }

    updateDisplay() {
        const timeElement = document.getElementById('timerTime');
        const labelElement = document.getElementById('timerLabel');
        
        if (timeElement && labelElement) {
            const minutes = Math.floor(this.timeLeft / 60);
            const seconds = this.timeLeft % 60;
            timeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            labelElement.textContent = this.isBreak ? 'Break Time' : 'Focus Time';
        }
    }

    playNotificationSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    showNotification(title, message) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: message,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236366f1"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
            });
        }
    }

    getData() {
        return {
            focusTime: this.focusTime,
            breakTime: this.breakTime
        };
    }

    loadData(data) {
        if (data) {
            this.focusTime = data.focusTime || 25;
            this.breakTime = data.breakTime || 5;
            
            const focusInput = document.getElementById('focusTime');
            const breakInput = document.getElementById('breakTime');
            
            if (focusInput) focusInput.value = this.focusTime;
            if (breakInput) breakInput.value = this.breakTime;
            
            this.timeLeft = this.focusTime * 60;
            this.updateDisplay();
        }
    }
}

// Goals Tracker Module
class GoalsModule {
    constructor() {
        this.goals = [];
    }

    init() {
        this.setupEventListeners();
        this.renderGoals();
        this.updateProgress();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('addGoalBtn');
        const input = document.getElementById('goalInput');
        
        if (addBtn && input) {
            addBtn.addEventListener('click', () => this.addGoal());
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addGoal();
            });
        }
    }

    addGoal() {
        const input = document.getElementById('goalInput');
        const text = input.value.trim();
        
        if (text) {
            const goal = {
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            this.goals.push(goal);
            input.value = '';
            this.renderGoals();
            this.updateProgress();
        }
    }

    toggleGoal(id) {
        const goal = this.goals.find(g => g.id === id);
        if (goal) {
            goal.completed = !goal.completed;
            this.renderGoals();
            this.updateProgress();
        }
    }

    deleteGoal(id) {
        this.goals = this.goals.filter(g => g.id !== id);
        this.renderGoals();
        this.updateProgress();
    }

    renderGoals() {
        const container = document.getElementById('goalsList');
        if (!container) return;

        if (this.goals.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No goals set yet. Add your first goal!</p>';
            return;
        }

        container.innerHTML = this.goals.map(goal => `
            <div class="goal-item ${goal.completed ? 'completed' : ''}">
                <input type="checkbox" class="goal-checkbox" 
                       ${goal.completed ? 'checked' : ''} 
                       onchange="dashboard.modules.goals.toggleGoal(${goal.id})">
                <span class="goal-text">${this.escapeHtml(goal.text)}</span>
                <button class="goal-delete" onclick="dashboard.modules.goals.deleteGoal(${goal.id})">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `).join('');
    }

    updateProgress() {
        const total = this.goals.length;
        const completed = this.goals.filter(g => g.completed).length;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${progress}% Complete`;
        }
    }

    getStats() {
        const total = this.goals.length;
        const completed = this.goals.filter(g => g.completed).length;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        return { progress };
    }

    getData() {
        return this.goals;
    }

    loadData(data) {
        this.goals = data || [];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize dashboard when DOM is loaded
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new ProductivityDashboard();
    
    // Request notification permission for Pomodoro timer
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
});

// Make dashboard globally accessible for inline event handlers
window.dashboard = dashboard;