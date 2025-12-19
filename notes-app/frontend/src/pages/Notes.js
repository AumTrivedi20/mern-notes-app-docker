import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";


export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const loadNotes = async () => {
    const res = await axios.get("http://localhost:5000/notes", {
      headers: { Authorization: localStorage.getItem("token") }
    });
    setNotes(res.data);
  };

  const addNote = async () => {
    await axios.post("http://localhost:5000/notes",
      { title, content },
      { headers: { Authorization: localStorage.getItem("token") } }
    );
    loadNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`, {
      headers: { Authorization: localStorage.getItem("token") }
    });
    loadNotes();
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (

    
  <div className="notes-container">

    {/* Add Note Card */}
    <div className="add-note-card">
      <h2>Your Notes</h2>

      <input
        placeholder="Title"
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Content"
        onChange={e => setContent(e.target.value)}
      />

      <button onClick={addNote}>Add Note</button>
    </div>

    {/* Notes List */}
    <ul className="notes-list">
      {notes.map(n => (
        <li className="note-card" key={n._id}>
          <b>{n.title}</b>
          <p>{n.content}</p>
          <button onClick={() => deleteNote(n._id)}>Delete</button>
        </li>
      ))}
    </ul>

  </div>
  
);

}
