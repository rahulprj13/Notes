import { useEffect, useState } from "react";

function App() {

  // Load from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // CREATE & UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    if (editId) {
      // UPDATE
      const updated = todos.map(todo =>
        todo.id === editId ? { ...todo, text: input } : todo
      );
      setTodos(updated);
      setEditId(null);
    } else {
      // CREATE
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: input
        }
      ]);
    }

    setInput("");
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // EDIT
  const editTodo = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  const downloadFile = () => {
  if (todos.length === 0) {
    alert("No todos to download");
    return;
  }

  // Convert todos to text format
  const content = todos
    .map((todo, index) => `${index + 1}. ${todo.text}`)
    .join("\n");

  // Create blob
  const blob = new Blob([content], { type: "text/plain" });

  // Create download link
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "todos.txt";
  a.click();

  // Clean up
  URL.revokeObjectURL(url);
};

  return (
    <div style={{ width: "400px", margin: "40px auto" }}>
      <h2>Simple CRUD Todo App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
        
        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul>
        {todos.length === 0 && <p>No todos found</p>}

        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => editTodo(todo)}>
              Edit
            </button>
            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
            <button onClick={downloadFile}>Download</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;