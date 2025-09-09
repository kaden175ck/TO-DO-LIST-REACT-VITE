import { useState } from "react";

function EditForm({ todo, editTodo }) {
  const [content, setContent] = useState(todo.content);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = content.trim();
    if (!text) return;
    editTodo(todo.id, text);
  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Edit to-do item"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">Finish</button>
    </form>
  );
}

export default EditForm;

