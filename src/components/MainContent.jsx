import Counter from "./Counter"
import LiveText from "./LiveText"
import Image from "./Image"
import TodoList from "./TodoList"
import ProductView from "./productView"
import { Route,Routes } from "react-router-dom"
import CreateProduct from "./CreateProduct"
import UpdateProduct from "./UpdateProduct"
import Login from "./Login"
import Register from "./Register"
import ProtectedRoute from "./ProtectedRoute"
const Main = (props)=>{
    let {uname} = props
    let test = 'We are Good students'
    let x = ['apple','tv','mobile','mouse','charger']
    return(
        <div className="main">
            <Routes>
                <Route element={<ProtectedRoute/>}>
                    <Route path="/" element={<TodoList/>}/>
                    <Route path="/view" element={<ProductView/>}/>
                    <Route path="/create" element={<CreateProduct/>}/>
                    <Route path="/update/:id" element={<UpdateProduct/>}/>
                </Route>
                <Route path='/login' element={<Login/>}/>
                <Route path='/register' element={<Register/>}/>
            </Routes>
        </div>
    )
}

export default Main