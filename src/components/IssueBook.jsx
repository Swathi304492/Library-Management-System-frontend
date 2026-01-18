import React,{useState,useEffect} from 'react';
function IssueBook(){
     const[books,setBooks]=useState([]);
     const[bookId,setBookId]=useState("");
     const[studentName,setStudentName]=useState("");
     useEffect(()=>{
        fetch("http://localhost:8080/book")
        .then(res=>res.json())
        .then(data=>setBooks(data))
     },[]);
     const handleIssue= ()=>{
        fetch(
            `http://localhost:8080/issue?bookId=${bookId}&studentName=${studentName}`,
            { method: "POST" }
        ).then(()=>{
            alert("Book Issued Successfully");
            setBookId("");
            setStudentName("");
        });
     };
     return(
        <div className='section pink-bg'>
            <h2 className='section-title'>Issue Book</h2>
            <div className='form-card'>
                <select value={bookId} onChange={e=>setBookId(e.target.value)}>
                    <option value="">Select Book</option>
                    {books.map(book=>(
                        <option key={book.id} value={book.id}>{book.title}</option>
                    ))}
                </select>
                <input type="text" placeholder="Student Name" value={studentName} onChange={e=>setStudentName(e.target.value)}/>
                <button onClick={handleIssue}>Issue Book</button>
            </div>
        </div>
     );
}
export default IssueBook;