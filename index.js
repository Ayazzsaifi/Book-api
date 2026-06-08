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
    res.json({
        msg:"Done"
    });
});

app.delete('/delete/:id',function(req,res){
    const bookID=Number(req.params.id);
    const updatedBook=books.filter(function(singlebook){
        return singlebook.id !== bookID
    })

    books=updatedBook;

    res.json({
        msg:"DONE"
    });

})

app.get('/books/:id',function(req,res){
    const bookID=parseInt(req.params.id);
    const book=books.find(function(b){
        return b.id === bookID;
    })
    if(book){
        res.json(book)
    }
    else{
        res.json({
            msg:"book nto found"
        });
    }
});


app.listen(3000);