import image from '../assets/react_image.png'
import '../css/image.css'
import { useState } from 'react'

const Image = ()=>{
    let [flag,setFlag] = useState(true)
    let ShowHide = ()=>{
        setFlag(!flag)
    }
    return(
        <div className="image">
            <h3 className='h3'>we will learn conditional rendering with help of show/hide button</h3>
            <button className='btn btn-primary d-block mb-4' onClick={ShowHide}>Show/Hide</button>
            {flag?<p className='text-capitalize'>image is showing...</p>:<p className='text-capitalize'>image is hidden....</p>}
            {flag && <img src={image} class="img-fluid" alt="..."></img>}
        </div>
    );
}

export default Image