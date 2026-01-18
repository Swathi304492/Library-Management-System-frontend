import React,{useState,useEffect} from "react";
function IssueHistory(){
    const[issues,setIssues]=useState([]);
    const loadIssues = () => {
        fetch("http://localhost:8080/issue")
        .then(res=>res.json())
        .then(data=>setIssues(data));
    }
    useEffect(()=>{
        loadIssues();
    },[]);
    const handleReturn = (id) =>{
        fetch("http://localhost:8080/issue/${id}/return",{
            method:"PUT"
        })
        .then(loadIssues);
    };
    return(
        <div className="section">
            <div className="section-title">Issue History</div>
            <div className="table-card">
                <table>
                    <thead>
                    <tr>
                        <th>Book</th>
                        <th>Student</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                        {issues.map(issue =>(
                            <tr key={issue.id}>
                                <td>{issue.book.title}</td>
                                <td>{issue.student_name}</td>
                                <td>{issue.status}</td>
                                <td>
                                    {issue.status==="Issued"&&(
                                        <button onClick={()=>handleReturn(issue.id)}>
                                            Return
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tbody>

                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default IssueHistory;