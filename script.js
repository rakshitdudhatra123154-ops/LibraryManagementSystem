const form = document.getElementById("book-form");
const list = document.getElementById("book-list");
const search = document.getElementById("search");
const emptyMessage = document.getElementById("empty-message");

let books = JSON.parse(localStorage.getItem("libraryBooks") || "[]");

function saveBooks() {
  localStorage.setItem("libraryBooks", JSON.stringify(books));
}

function renderBooks(filter = "") {
  list.innerHTML = "";
  const query = filter.trim().toLowerCase();
  const visibleBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );

  visibleBooks.forEach(book => {
    const row = document.createElement("tr");
    [book.title, book.author, book.isbn].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => {
      books = books.filter(item => item.id !== book.id);
      saveBooks();
      renderBooks(search.value);
    });
    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    list.appendChild(row);
  });

  emptyMessage.hidden = visibleBooks.length > 0;
  emptyMessage.textContent = books.length ? "No matching books found." : "No books added yet.";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const isbn = document.getElementById("isbn").value.trim();

  books.push({ id: crypto.randomUUID(), title, author, isbn });
  saveBooks();
  form.reset();
  renderBooks(search.value);
});

search.addEventListener("input", () => renderBooks(search.value));
renderBooks();
