// function Book(title,pages, read){
//     this.title = title;
//     this.pages = pages;
//     this.read = read;
//     this.info = function(){
//       console.log(title, pages, read);
//     }
// }

// const theHobbit = new Book('the hobbit by J-R-R Tolken','295 Pages', "Haven't read it yet");
// const lotr = new Book('Lord of the rings by J,R,R Tolken', '300 pages', "Haven't read it yet")
// theHobbit.info();
// lotr.info();

const a = document.getElementById('new-book');
const myLibrary = [];
const container = document.getElementById('container')

function Book(title, pages, status){
    this.title = title;
    this.pages = pages;
    this.status = status;
    this.info = function(){
        myLibrary.push(title, pages, status);
        container.innerHTML += `<h2> Title: ${title} Pages number: ${pages} Status: ${status} </h2>`;
    }
}
const GOT = new Book('Game of Thrones by J,R,R Martin', '600 Pages', "Haven't read it yet");
const Witcher = new Book('The Witcher', '200 pages', 'Not read')
GOT.info();
Witcher.info();
a.addEventListener('click', addBookToLibrary)

function addBookToLibrary(title, pages, status){
    title = prompt("Enter a book's title and author name!");
    pages = prompt("Enter total pages number! ");
    status = prompt("Have you read the book yet? ");
    myLibrary.push({title,pages,status});
    container.innerHTML += `<h2> Title: ${title} Pages number: ${pages} Status: ${status} </h2>`;
}
console.log(myLibrary)

