const noteForm = document.getElementById('note-form');
const notesList = document.getElementById('notes-list');
const searchInput = document.getElementById('search');

let notes = JSON.parse(localStorage.getItem('notes')) || [];
let editIndex = -1; // Track which note is being edited

function displayNotes(filteredNotes = notes) {
  notesList.innerHTML = '';
  filteredNotes.forEach((note, index) => {
    const noteEl = document.createElement('div');
    noteEl.className = 'note';
    noteEl.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <div class="note-buttons">
        <button class="edit" onclick="editNote(${index})">Edit</button>
        <button onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    notesList.appendChild(noteEl);
  });
}

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();

  if (title && content) {
    if (editIndex === -1) {
      notes.push({ title, content });
    } else {
      notes[editIndex] = { title, content };
      editIndex = -1;
    }
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes();
    noteForm.reset();
  }
});

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem('notes', JSON.stringify(notes));
  displayNotes();
}

function editNote(index) {
  const note = notes[index];
  document.getElementById('title').value = note.title;
  document.getElementById('content').value = note.content;
  editIndex = index;
}

searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm) ||
    note.content.toLowerCase().includes(searchTerm)
  );
  displayNotes(filteredNotes);
});

window.onload = displayNotes;
