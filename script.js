const shelf = document.getElementById("shelf");
const dialog = document.getElementById("dialog");
const showBtn = document.getElementById("show-dialog");
const form = document.querySelector("form")
const myLibrary = []

function Book(id, name, author, pages, readStatus) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.readStatus = readStatus;
}

function addBooktoLibrary(name, author, pages, readStatus) {
    myLibrary.push(new Book(crypto.randomUUID(), name, author, pages, readStatus));
}

function ShelfUpdater() {
    shelf.innerHTML = '';
    for(let i = 0; i < myLibrary.length; i++) {
        const book = myLibrary[i];
        const newBook = document.createElement("div");
        newBook.className="book";

        console.log()

        const p1 = document.createElement("p");
        p1.textContent = `${book.name}`
        const p2 = document.createElement("p");
        p2.textContent = `Author: ${book.author}`
        const p3 = document.createElement("p");
        p3.textContent = `Pages: ${book.pages}`
        const p4 = document.createElement("p");
        p4.textContent = `${book.readStatus ? "Read" : "Unread"}`;
        const btn1 = document.createElement("button")
        btn1.textContent = book.readStatus ? "Unread" : "Read";
        btn1.addEventListener("click", () => {
            const idx = myLibrary.findIndex((element) => element.id === book.id);
            myLibrary[idx].readStatus ^= 1;
            ShelfUpdater();
        });

        const btn2 = document.createElement("button")
        btn2.textContent = "Remove";
        btn2.addEventListener("click", () => {
            const idx = myLibrary.findIndex((element) => element.id === book.id);
            myLibrary.splice(idx, 1);
            ShelfUpdater();
        });

        newBook.appendChild(p1);
        newBook.appendChild(p2);
        newBook.appendChild(p3);
        newBook.appendChild(p4);
        newBook.appendChild(btn1);
        newBook.appendChild(btn2);

        shelf.appendChild(newBook)
    }
}

addBooktoLibrary("some book", "someone", 69, true);
ShelfUpdater();

showBtn.addEventListener("click", () => {
    dialog.showModal();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("book").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const readStatus = document.getElementById("status").checked;

    addBooktoLibrary(name, author, pages, readStatus);
    ShelfUpdater();

    form.reset();
    dialog.close();
})


