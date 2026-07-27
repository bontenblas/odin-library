// function Book(title, author, pages, read) {
//     this.id = crypto.randomUUID();
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.read = read;
// }

class Book{
    constructor(title, author, pages, read) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }

    toggleRead = ()=> {
        this.read = !this.read
    }

    addBookToLibrary(book) {
        myLibrary.push(book)
    }

    displayBooks() {
        for (let i = 0; i < myLibrary.length; i++) {
            const card = document.createElement('div')
            const displayTitle = document.createElement('h2');
            const displayAuthor = document.createElement('p');
            const displayPages = document.createElement('p');
            const displayRead = document.createElement('p');
            const delBook = document.createElement('button')
            const changeRead = document.createElement('button')

            delBook.addEventListener('click', ()=>{
                for (let j = 0; j < myLibrary.length; j++) {
                    if (myLibrary[j].id === card.dataset.bookId) {
                        myLibrary.splice(j, 1)
                        card.remove()
                    } 
                }
            })

            changeRead.addEventListener('click', ()=> {
                this.toggleRead()
                
                if (myLibrary[i].read === true) {
                    displayRead.textContent = 'Read'
                } else {
                    displayRead.textContent = 'Not Read'
                }
            })
            
            card.classList.add('card')
            card.dataset.bookId = myLibrary[i].id
            delBook.classList.add('del-book')
            displayTitle.classList.add('display-title')
            displayAuthor.classList.add('display-author')
            displayPages.classList.add('display-pages')
            displayRead.classList.add('display-read')

            displayTitle.textContent = myLibrary[i].title
            displayAuthor.textContent = myLibrary[i].author
            displayPages.textContent = myLibrary[i].pages

            if (myLibrary[i].read === true) {
                displayRead.textContent = 'Read'
            } else {
                displayRead.textContent = 'Not Read'
            }

            delBook.textContent = 'Delete'
            changeRead.textContent = 'Change Read Status'
            card.append(displayTitle, displayAuthor, displayPages, displayRead);
            container.append(card)
            card.append(delBook)
            card.append(changeRead)
        }
    }
}

// Book.prototype.toggleRead = function() {
//     this.read = !this.read
// } 

// function addBookToLibrary(book) {
//     myLibrary.push(book);
// }

// function displayBooks() {
    
// }

const myLibrary = [];
const container = document.querySelector('#container');
const showBookDialog = document.getElementById('show-book-dialog');
const bookDialog = document.getElementById('book-dialog');
const bookForm = document.getElementById('book-form')
const addBook = document.getElementById('add-book')
const inputTitle = document.getElementById('input-title')
const inputAuthor = document.getElementById('input-author')
const inputPages = document.getElementById('input-pages')
const inputRead = document.getElementById('input-read')

showBookDialog.addEventListener('click', () => {
    bookDialog.showModal()
})

bookForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const getTitle = inputTitle.value.trim();
    const getAuthor = inputAuthor.value.trim();
    const getPages = inputPages.value.trim();
    const getRead = inputRead.value.trim();
    const book = new Book(getTitle, getAuthor, getPages, getRead)

    container.innerHTML = ''
    book.addBookToLibrary(book)
    book.displayBooks()
    bookForm.reset()
    bookDialog.close()
})
