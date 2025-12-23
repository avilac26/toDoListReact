 import React, { useState } from "react";
import './todoApp.css';

function Todo({item, onUpdate, onDelete}){

    const [isEdit, setIsEdit]=useState(false);

    function FormEdit(){

        const [newValue, setNewValue] = useState(item.title)

        function handleChange(e){
            const value = e.target.value;
            setNewValue(value);
        }

        function handleClickUpdateTodo(){
            onUpdate(item.id, newValue);
            setIsEdit(false)
        }

        return (
            <form className="todoUpdateForm">
                <input type="text" className="todoInfo" onChange={handleChange} />
                <button className="button" onClick={handleClickUpdateTodo}>Update</button>
            </form>
        )
    }

    function TodoElement(){
        return(
            <div className="todoInfo">
                <span className="todoTitle">{item.title} </span>
                <button 
                    className="button"
                    onClick={() => setIsEdit(true)}>Edit
                </button> 
                <button 
                    className="buttonDelete"
                    onClick={() => onDelete(item.id)}>Delete
                </button>  
            </div>
        )
    }

    return (
        <div>
            <div className="todo">
                {isEdit ? <FormEdit /> : <TodoElement />}
            </div>
        </div>
    )
}

 
 export default Todo;