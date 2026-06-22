import { useState } from "react"

const LiveText = ()=>{
    let [livetext,setLivetext] = useState('')
    let updateText = (event)=>{
        // text = event.target.value
        // print(text)
        setLivetext(event.target.value)
    }
    return(
        <div className="livetext mt-5">
            <h1 className="text-primary bold fw-500">Live Text App</h1>
            <input onChange={updateText} type="text" class="form-control" id="livetext" placeholder="Enter text to see live text you entered"></input>
            <p className="text-success fs-5 mt-4">{livetext}</p>
        </div>
    )
}

export default LiveText