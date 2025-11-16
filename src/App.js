import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const API="https://books-6263.onrender.com/api/";
  const[books,setBooks]=useState([]);
  const[form,setForm]=useState({title:" ",description:" "})
  const[eid,setEid]=useState(null);
  const[eform,setEform]=useState({title:"",description:""});
  const loaditems=async()=>
  {
    const res=await fetch(API);
    const data=await res.json();
    setBooks(data);
  }
  useEffect(()=>
  {
     loaditems();
  },[]);
  const create=async ()=>
  {
    await fetch(API,{
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify(form),
    });
    setForm({title:"",description:""});
    loaditems();
  }
const deletea=async(id)=>{
await fetch(API+id,{
  method:"DELETE",
}

)
loaditems();
  }
  const startedit=async (book)=>
  {
    setEid(book._id);
    setEform({title:book.title,description:book.description});
  }
const updatebook=async ()=>
{
  await fetch(API+eid,{
    method:"PUT",
    headers:{"content-type":"application/json"},
    body:JSON.stringify(eform)
  })
  setEid(null);
  setEform({title:"",description:""});
  loaditems();
}
  return (
    <div className="App">
      <h1> simple storage app </h1>
      <h3> add item</h3>
       <input
        placeholder="Title"
         value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <br></br>
        <textarea placeholder='description' value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} ></textarea>
        <br>
        </br>
        <button onClick={create}>submit</button>
        <hr></hr>
        <h3>
          books
        </h3>
        {books.map(book=>
        (
        <div className="book-card" key={book._id}>
          
      {(eid==book._id)?(
        <>
        <input type='text' value={eform.title} onChange={(e)=>setEform({...eform,title:e.target.value})}/>
        <textarea value={eform.description} onChange={(e)=>setEform({...eform,description:e.target.value})}/>
      <button onClick={()=>updatebook()}>update1</button>
      <button onClick={()=>setEid(null)}>cancel</button>
        </>
      ):(

          <>
          <h3>{book.title}</h3>
          <h2>{book.description}</h2>
          <button onClick={()=>startedit(book)}>update</button>
          <button className="delete-btn" onClick={()=>deletea(book._id)}>delete</button>
          </>
)}
          </div>
        ))}
    </div>
  );
}

export default App;
