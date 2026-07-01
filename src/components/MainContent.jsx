import Counter from "./Counter"
import LiveText from "./LiveText"
import Image from "./Image"
import TodoList from "./TodoList"
import ProductView from "./productView"
import { Route,Routes } from "react-router-dom"
import CreateProduct from "./CreateProduct"
import UpdateProduct from "./UpdateProduct"
const Main = (props)=>{
    let {uname} = props
    let test = 'We are Good students'
    let x = ['apple','tv','mobile','mouse','charger']
    return(
        <div className="main">
            <Routes>
                <Route path="/" element={<TodoList/>}/>
                <Route path="/view" element={<ProductView/>}/>
                <Route path="/create" element={<CreateProduct/>}/>
                <Route path="/update/:id" element={<UpdateProduct/>}/>

            </Routes>
        </div>
    )
}

export default Main