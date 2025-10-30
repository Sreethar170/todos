
import { use, useState } from "react";
import { useEffect } from "react";
export default function Todo(){

    const [title, settitle]=useState("");
    const [description, setdescription]=useState("");
    const [todos, settodos]=useState([]);
    const [error, seterror]=useState("");
    const [success, setsuccess]=useState("");
    const [edit, setEdit]=useState(-1);
    const [editTitle, setEdittitle]=useState("");
    const [editDescription, setEditdescription]=useState("");


    const aptUrl="http://localhost:8000";

    const handleDelete=(id)=>{
        if(window.confirm("Are you sure to delete this item?")){
        fetch(aptUrl+"/todos/"+id,{
            method: "DELETE"
        }).then((res)=>{
            if(res.ok){
              const updatedTodos=  todos.filter((item)=>item._id !==id);
              settodos(updatedTodos);
                setsuccess("Todo item Deleted successfully");
                setTimeout(() => {
                    setsuccess("");
                }, 3000);
                setEdit(-1)
            }else{
                seterror("Failed to Update todo item");
                setTimeout(()=>{
                    seterror("");
                },3000);
            }
        }).catch((err)=>{
            seterror("Error: " + err.message);
            setTimeout(()=>{
                seterror(""); 
            }, 3000);
        });
    }
    }
    const handleUpdate=()=>{
    
    if(editTitle.trim() !=='' && editDescription.trim()!=='' ){
        fetch(aptUrl+"/todos/"+edit,{
            method: "PUT",
            headers:{
                
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({title: editTitle,description: editDescription})
        }).then((res)=>{
            if(res.ok){
                
                const updateedTodos=todos.map((item)=>{
                    if(item._id===edit){
                      item.title=editTitle;
                      item.description=editDescription;
                     
                    }
                    return item;  
                })
               settodos(updateedTodos)
                setsuccess("Todo item Updated successfully");
                setTimeout(() => {
                    setsuccess("");
                }, 3000);
                setEdit(-1)
            }else{
                seterror("Failed to Update todo item");
                setTimeout(()=>{
                    seterror("");
                },3000);
            }
        }).catch((err)=>{
            seterror("Error: " + err.message);
            setTimeout(()=>{
                seterror(""); 
            }, 3000);
        });
    }
    }
     const handleEdit=(item)=>{
        setEdit(item._id);
        setEdittitle(item.title);
        setEditdescription(item.description);
    }
    
const handelEditcancel=()=>{
    setEdit(-1);
}

const handleSubmit=()=>{
    seterror("");
    setsuccess("");
    if(title.trim() !=='' && description.trim()!==''){
        fetch(aptUrl+"/todos",{
            method: "POST",
            headers:{
                
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({title, description})
        }).then((res)=>{
            if(res.ok){
                settodos([...todos, {title, description}]);
                setsuccess("Todo item added successfully");
                setTimeout(() => {
                setsuccess("");
                }, 3000);
                settitle("");
                setdescription("");
            }else{
                seterror("Failed to add todo item");
                setTimeout(()=>{
                    seterror("");
                },3000);
            }
        }).catch((err)=>{
            seterror("Error: " + err.message);
            setTimeout(()=>{
                seterror(""); 
            }, 3000);
           
        });

         
    }
    }
useEffect(()=>{
    getItems();
},[]);
const getItems=()=>{
    fetch(aptUrl+"/todos")
    .then((res)=>res.json())
    .then((data)=>settodos(data))
    .catch((err)=>seterror("Error: " + err.message));
}

    return <>
    <div className="row p-3 bg-success text-light"><h1>To-Dos</h1></div>
    <div className="row">
        <h2>Add item</h2>
        {success && <p style={{ color: "green" }}> {success}</p>}
        <div className="form-group d-flex gap-2">
            <input  onChange={(e)=>settitle(e.target.value)} placeholder="Add title..." type="text" value={title} />
            <input  onChange={(e)=>setdescription(e.target.value)} placeholder="Add description..." type="text" value={description}/>
            <button className="btn btn-dark" onClick={handleSubmit}>Add</button>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
    <div className="row mt-4">
        <h2>Task List</h2>
        <ul className="list-group ">
{
    todos.map((item)=>
        
            <li className="list-group-item d-flex justify-content-between align-items-center my-2">
                <div className="d-flex flex-column fw-bold" >
                    {
                        edit == -1 || edit!=item._id ? <>
                <span>{item.title} </span>
                <span>{item.description} </span>
                        </> : <>  
                         <input  onChange={(e)=>setEdittitle(e.target.value)} placeholder="Update Title..." type="text" value={editTitle} />
                         <input  onChange={(e)=>setEditdescription(e.target.value)} placeholder="Update description..." type="text" value={editDescription}/> 
                         </>
                    }
                </div>
                <div className="d-flex gap-2">
                { edit == -1 || edit !=item._id ? <button className="btn btn-primary btn-sm float-end mx-2" onClick={()=>handleEdit(item)}>Edit</button> : <button onClick={handleUpdate} className="btn btn-warning">Update</button>}
                { edit == -1 || edit !=item._id ? <button className="btn btn-danger btn-sm float-end" onClick={()=>handleDelete(item._id)}>Delete</button>:
                <button className="btn btn-danger btn-sm float-end" onClick={handelEditcancel}>Cancel</button>}
                </div>
            </li>
    )
    }
             </ul>
    </div>
    
    
    </>
}