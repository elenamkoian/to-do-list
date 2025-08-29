import { useState } from "react"

//controlled
export const AddToDo = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    if(!text.trim()) {
      return setError("Please fill in the input field");
    }
    setError("");
    onAdd(text);
    setText("")
  }

  return <div>
      <p>Add todo</p>
      {error && <p style={{color: "red"}}>{error}</p>}
      <div style={{ display: 'flex', gap: "4px" }}>
        <input value={text} onChange={(ev) => setText(ev.target.value)} />
        <button onClick={handleSave}>Save</button>
      </div>
    </div>
}