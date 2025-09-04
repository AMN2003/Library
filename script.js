// document title
document.title = "Library"

// getting the button id for a new-book button
const a = document.getElementById('new-book');

//empty array to add books into
const myLibrary = [];

//getting element of parent 
const container = document.getElementById('container')

let children = document.createElement('div')

//function to take book information give it a unique id take title status and page number
function Book(title, pages, status){
    
    return{
        id: crypto.randomUUID(),
        title: title,
        pages: pages,
        status: status,
        info: function(){
            myLibrary.push(title, pages, status);
            let children = document.createElement('div')
            children.className = 'card';

            children.innerHTML = `
                <div class="book">
                    <h2> Title: ${title} </h2>  
                    <p>Pages number: ${pages} </p> 
                    <p>Status: ${status} </p>
                    <button class="remove-button">Remove Book</button>
                </div>`;  
                children.querySelector('.remove-button').addEventListener('click', (e) => {
                  const bookItem = e.target.closest('.book');
                  bookItem.remove();
                  children.remove();
                });
                

            container.appendChild(children);
        }
    }
}

const GOT = new Book('Game of Thrones by J,R,R Martin', '600 Pages', "Haven't read it yet");
const Witcher = new Book('The Witcher', '200 pages', 'Not read')
console.log( GOT.id)
console.log(Witcher.id)
GOT.info();
Witcher.info();


const button = document.getElementById("showFormBtn");
const form = document.getElementById("bookForm");



button.addEventListener("click", () => {
  if (form.style.display === "none") {
    form.style.display = "block";
  } else {
    form.style.display = "none";
  }

});


const submit = document.getElementById('submit');

submit.addEventListener('click', submi);
function submi(event){
    event.preventDefault();
    id = crypto.randomUUID();
    let title = document.getElementById('title').value;
    let pages = document.getElementById('pages').value;
    let status = document.getElementById('status').value;


    myLibrary.push(id, title, pages, status);
    let children = document.createElement('div')
    children.className = 'card';

    children.innerHTML = 
        `
        <div class="book">
            <h2> Title: ${title} </h2>  
            <p>Pages number: ${pages} </p> 
            <p>Status: ${status} </p>
            <button class="remove-button">Remove Book</button>
        </div>
        `;
        children.querySelector('.remove-button').addEventListener('click', (e) => {
            const bookItem = e.target.closest('.book');
            bookItem.remove();
            children.remove();
        });
    container.appendChild(children);
    form.style.display = "none";
    form.reset()
}
