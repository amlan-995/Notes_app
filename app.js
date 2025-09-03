const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

function showNotes() {
    const notes = localStorage.getItem("notes");
    notesContainer.innerHTML = notes ? notes : "";
    attachNoteListeners();
}
showNotes();

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

// Attach keyup event to all notes
function attachNoteListeners() {
    const notes = document.querySelectorAll(".input-box");
    notes.forEach(nt => {
        nt.onkeyup = function () {
            updateStorage();
        };
    });
}

// Create notes
createBtn.addEventListener("click", () => {
    let inputBox = document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src = "delete.png";
    inputBox.appendChild(img);
    notesContainer.appendChild(inputBox);
    updateStorage();
    attachNoteListeners();
});

// Delete button logic
notesContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        updateStorage();
    }
});

// to add new line each time Enter is pressed inside a note
document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault()
        document.execCommand("insertHTML", false, "<br><br>");
    }
});
