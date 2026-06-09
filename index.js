const express = require('express');
const app = express();

app.use(express.json());

let books = [{
    //main branch
    bookName: "UNF*CK YOURSELF",
    author: "Gary Jhon"
}, {
    bookName: "HARRY POTTER",
    author: "JK ROLLING"
}, {
    bookName: "RICH DAD AND POOR DAD",
    author: " Robert Kiyosaki and Sharon Lechter"
}];

for (let i =0; i<books.length;i++){
    books[i].id=Math.floor(Math.random()*1000)
}

app.get('/books',function(req,res){
    const allBooks=books;
    res.json(allBooks);
});

app.post('/books',function(req,res){
    const newBook=req.body;
    newBook.id=Math.floor(Math.random()*1000)
    books.push(newBook);
    res.status(201).json({
        msg:"Done"
    });
});

app.get('/books/:id',function(req,res){
    const bookID=Number(req.params.id);
    const book= boook.find(function(b){
        return b.id===bookID;
    })
    if(book){
        res.status(200).json(book);
    }
    else{
        res.status(404).json({
            msg:"book nto found"
        })
    }

});

app.delete('/delete/:id',function(req,res){
    const bookID=Number(req.params.id);
    const updatedBook=books.find(function(b){
        return b.id === bookID
    })
    if (!book) {
        return res.status(404).json({ msg: "Book not found" });
    }
    
    const updatedBook = books.filter(function(singlebook) {
        return singlebook.id !== bookID;
    });
    books = updatedBook;
    res.status(200).json({ msg: "DONE" });
});


app.listen(3000);