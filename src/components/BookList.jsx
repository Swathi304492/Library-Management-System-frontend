import React,{useState,useEffect} from 'react';
function BookList(){
    const[books,setBooks]=useState([]);
    useEffect(()=>{
        fetch("http://localhost:8080/book")
        .then(res=>res.json())
        .then(data=>setBooks(data));
    },[]);
    return(
        <div className='section'>
            <h2 className='section-table'>Books List</h2>
            <div className='card-container'>
                {books.map(book=>(
                    <div className='card' key={book.id}>
                        <h3>{book.title}</h3>
                        <p><b>Author: </b></p>{book.author}
                        <p><b>Available copies: </b></p>{book.availableCopies}
                    </div>
                ))}
            </div>
        </div>
    );
}
export default BookList;