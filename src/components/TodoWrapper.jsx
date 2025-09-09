import { useState } from "react";
import CreateForm from "./CreateForm";
import Todo from "./Todo";

function TodoWrapper() {
  const [todos, setTodos] = useState([]);

  const addTodo = (content) => {
    setTodos([
      ...todos,
      { content, id: Date.now(), isCompleted: false, isEditing: false },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleCompleted = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const toggleIsEditing = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo
      )
    );
  };

  const editTodo = (id, newContent) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, content: newContent, isEditing: false }
          : todo
      )
    );
  };

  return (
    <div className="wrapper">
      <h1>To Do List</h1>
      <CreateForm addTodo={addTodo} />

      {todos.length === 0 ? (  
        <p className="empty-message">No tasks yet, add one!</p>
      ) : (
        todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleCompleted={toggleCompleted}
            toggleIsEditing={toggleIsEditing}
            editTodo={editTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoWrapper;


