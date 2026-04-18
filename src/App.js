import { useState } from "react";

function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setTaskText(value);

    if (value === "") {
      setError("Task cannot be empty");
    } else if (value.length < 3) {
      setError("Task must be at least 3 characters");
    } else {
      setError("");
    }
  }

  function addTask() {
    setTasks([...tasks, taskText]);
    setTaskText("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h2>Todo List</h2>

      <input value={taskText} onChange={handleChange} />

      <button onClick={addTask} disabled={error !== "" || taskText === ""}>
        Add
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>Total: {tasks.length}</p>

      {tasks.length === 0 && <p>No tasks yet</p>}

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;