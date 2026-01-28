import { useState } from "react";

export default function UndoEditor() {
  const [history, setHistory] = useState([""]);
  const [index, setIndex] = useState(0);

  const text = history[index];

  function handleChange(e) {
    const value = e.target.value;

    const newHistory = history.slice(0, index + 1);
    newHistory.push(value);

    setHistory(newHistory);
    setIndex(newHistory.length - 1);
  }

  function undo() {
    if (index > 0) setIndex(index - 1);
  }

  function redo() {
    if (index < history.length - 1) setIndex(index + 1);
  }

  return (
    <div>
      <h3>Undo / Redo Editor</h3>
      <textarea
        value={text}
        onChange={handleChange}
        style={{ width: "100%", height: 150 }}
      />
      <div>
        <button onClick={undo} disabled={index === 0}>Undo</button>
        <button onClick={redo} disabled={index === history.length - 1}>Redo</button>
        <span> History: {index + 1}/{history.length}</span>
      </div>
    </div>
  );
}
