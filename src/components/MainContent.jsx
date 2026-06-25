import Counter from "./Counter"
import LiveText from "./LiveText"
import Image from "./Image"
import TodoList from "./TodoList"
import ProductView from "./productView"
const Main = (props)=>{
    let {uname} = props
    let test = 'We are Good students'
    let x = ['apple','tv','mobile','mouse','charger']
    return(
        <div className="main">
            {/* <p>First component rendering</p>
            <h1>THis is main content</h1>
            <p>This example of variable usage</p>
            <p>hi mr {uname}</p>
            <p>{test}</p>
            <h1>List of Products</h1>
            {
                x.map((each)=>{
                    return <p>{each}</p>
                })
            }
            <Counter/>
            <LiveText/> */}
            {/* <Image/> */}
            {/* <TodoList/> */}
            <ProductView/>
        </div>
    )
}

export default Main