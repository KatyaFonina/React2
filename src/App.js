import React, { useState, useEffect } from 'react';
import './Notebook.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [{ id: Date.now(), title: 'Новая запись', content: '' }];
  });

  const [currentNoteId, setCurrentNoteId] = useState(() => {
    const saved = localStorage.getItem('notes');
    const initialNotes = saved ? JSON.parse(saved) : [{ id: Date.now(), title: 'Новая запись', content: '' }];
    return initialNotes[0]?.id || null;
  });

  const currentNote = notes.find(note => note.id === currentNoteId) || null;

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'Без названия',
      content: ''
    };
    setNotes(prev => [...prev, newNote]);
    setCurrentNoteId(newNote.id);
  };

  const updateNoteContent = (content) => {
    if (!currentNoteId) return;
    setNotes(prev =>
      prev.map(note =>
        note.id === currentNoteId ? { ...note, content } : note
      )
    );
  };

  const updateNoteTitle = (id, newTitle) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id ? { ...note, title: newTitle || 'Без названия' } : note
      )
    );
  };

  
  const deleteNote = (id) => {
    if (notes.length <= 1) {
      alert('Нельзя удалить последнюю запись!');
      return;
    }

    if (!window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      return;
    }

    const newNotes = notes.filter(note => note.id !== id);
    setNotes(newNotes);

    
    if (currentNoteId === id) {
      setCurrentNoteId(newNotes[0].id);
    }
  };

  return (
    <div className="notebook">
      <div className="sidebar">
        <button className="new-note-btn" onClick={createNote}>
          + Новая запись
        </button>
        <ul className="notes-list">
          {notes.map(note => (
            <li
              key={note.id}
              className={`note-item ${note.id === currentNoteId ? 'active' : ''}`}
            >
              <span
                className="note-title"
                onClick={() => setCurrentNoteId(note.id)}
              >
                {note.title}
              </span>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation(); 
                  deleteNote(note.id);
                }}
                title="Удалить запись"
              >
                удалить
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="editor">
        {currentNote ? (
          <>
            <input
              type="text"
              className="note-title-input"
              value={currentNote.title}
              onChange={(e) => updateNoteTitle(currentNote.id, e.target.value)}
              placeholder="Заголовок записи..."
            />
            <textarea
              className="note-textarea"
              value={currentNote.content}
              onChange={(e) => updateNoteContent(e.target.value)}
              placeholder="Введите текст записи..."
            />
          </>
        ) : (
          <p className="empty-state">Выберите запись или создайте новую</p>
        )}
      </div>
    </div>
  );
}

export default App;