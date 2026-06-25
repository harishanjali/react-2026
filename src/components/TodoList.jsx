import { useRef,useState } from "react"

const TodoList = ()=>{
    const [items,setItem]=useState([])
    let inputRef = useRef()
    let addItem = ()=>{
        let item = inputRef.current.value
        setItem([...items,item])
        inputRef=''
    }
    let removeItem = (idx)=>{
        let item = items.filter((each,i)=>{
            return i!=idx
        })
        setItem(item)
    }
    return(
        <>
        <div className="todolist d-flex w-50">
            <input className="form-control me-2" ref={inputRef} type="search" placeholder="Add your taks here" aria-label="Search"/>
            <button className="btn btn-outline-success" onClick={addItem}>ADD</button>
        </div>
        <div className="w-50 mt-5">
            <h2>List of tasks</h2>
            <ul>
                {
                    items.map((each,idx)=>{
                        return <li className="mb-4" key={idx}>
                            <span>{each}</span>
                            <span className="text text-primary ms-5 btn btn-danger text-white p-1" onClick={()=>removeItem(idx)}>Delete</span>
                        </li>
                    })
                }
            </ul>
        </div>
        </>
    )
}

export default TodoList