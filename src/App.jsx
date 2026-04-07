import { useState, useEffect, useRef } from "react";
import "./index.css";

/**
 * SIMPLE TASK MANAGER - React Hooks Demo
 *
 * useState: Manages data that changes and updates the UI
 * useEffect: Handles side effects (data loading, browser events)
 * useRef: Accesses DOM elements directly without re-rendering
 */

function App() {
  // ==========================================
  // useState: Create variables that trigger re-renders when changed
  // Syntax: const [value, setValue] = useState(initialValue)
  // ==========================================

  const [tasks, setTasks] = useState([]); // List of tasks
  const [inputValue, setInputValue] = useState(""); // Form input text
  const [isMobile, setIsMobile] = useState(false); // Screen size tracker

  // ==========================================
  // useRef: Create references that persist without causing re-renders
  // ==========================================

  const inputRef = useRef(null); // Reference to input DOM element
  const renderCount = useRef(0); // Counter that doesn't trigger re-renders

  // Increment render counter (invisible to user, exists in memory only)
  renderCount.current++;

  // ==========================================
  // useEffect: Run code after component renders
  // Syntax: useEffect(function, [dependencies])
  // Empty [] = run once on mount
  // [dependency] = run when that value changes
  // No array = run after every render
  // ==========================================

  // Effect 1: Load tasks from "API" on first render only
  useEffect(() => {
    console.log("Loading tasks...");

    // Simulate fetching data
    setTimeout(() => {
      setTasks([
        { id: 1, text: "Learn React hooks", done: false },
        { id: 2, text: "Build a project", done: false },
      ]);
    }, 800);

    // Cleanup function (runs when component unmounts)
    return () => console.log("Component cleanup");
  }, []); // Empty array = run once only

  // Effect 2: Listen for window resize to detect mobile
  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkSize(); // Check immediately
    window.addEventListener("resize", checkSize); // Listen for changes

    // Cleanup: remove listener to prevent memory leaks
    return () => window.removeEventListener("resize", checkSize);
  }, []); // Empty array = set up once, never re-run

  // ==========================================
  // Event Handlers
  // ==========================================

  const addTask = () => {
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      done: false,
    };

    setTasks([...tasks, newTask]); // Add to array
    setInputValue(""); // Clear input

    // useRef: Focus input without re-rendering
    inputRef.current.focus();
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <div
      className={`min-h-screen p-4 ${isMobile ? "bg-gray-900" : "bg-gray-800"} text-white`}
    >
      <div className="max-w-md mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-4 text-center">
          Task Manager {isMobile && "(Mobile)"}
        </h1>

        {/* Input Area */}
        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef} // useRef attaches here
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            className="flex-1 p-2 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 active:scale-95"
          >
            Add
          </button>
        </div>

        {/* Stats */}
        <div className="text-sm text-gray-400 mb-4 flex justify-between">
          <span>{tasks.filter((t) => !t.done).length} remaining</span>
          <span>Rendered: {renderCount.current} times (useRef)</span>
        </div>

        {/* Task List */}
        <div className="space-y-2">
          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Loading tasks...</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-2 p-3 rounded bg-gray-700 ${task.done ? "opacity-50" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 cursor-pointer"
                />
                <span className={`flex-1 ${task.done ? "line-through" : ""}`}>
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-300 px-2"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Hook Explanation Footer */}
        <div className="mt-8 p-4 bg-gray-700 rounded text-xs text-gray-300 space-y-2">
          <p>
            <strong>useState:</strong> tasks, inputValue, isMobile — changes
            update UI
          </p>
          <p>
            <strong>useEffect:</strong> Load data on mount, listen to resize
            events
          </p>
          <p>
            <strong>useRef:</strong> inputRef (focus), renderCount (silent
            counter)
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
