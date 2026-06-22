import { useState } from "react";

const Counter = ()=>{
    let [count,setCount] = useState(0)
    console.log(count)
    let increment=()=>{
        setCount(count+1)
    }
    let decrement=()=>{
        setCount(count-1)
    }
    return(
        <div>
            <h1>Counter App</h1>
            <button className="btn btn-primary" onClick={increment}>Increase +</button>
            <p className="text-success mt-3 fs-5">{count}</p>
            <button className="btn btn-primary" onClick={decrement}>Decrease -</button>
        </div>
    )
}

export default Counter;