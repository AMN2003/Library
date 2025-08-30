function Book(title,pages, read){
    this.title = title;
    this.pages = pages;
    this.read = read;
    this.info = function(){
      console.log(title, pages, read);
    }
}

const theHobbit = new Book('the hobbit by J-R-R Tolken','295 Pages', "Haven't read it yet");
const lotr = new Book('Lord of the rings by J,R,R Tolken', '300 pages', "Haven't read it yet")
theHobbit.info();
lotr.info();