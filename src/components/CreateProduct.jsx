import ProductForm from "./ProductForm"
import axios from "axios"
import Spinner from "./spinner"
const CreateProduct = ()=>{
    const addProduct = (product)=>{
        let url = 'http://127.0.0.1:8000/api/products/'
        let config = {"headers":{
            "Content-Type":"multipart/form-data"
        }}
        axios.post(url,product,config).then((res)=>{
            console.log(res)
        }).catch((err)=>{
            console.log(err)
        })
    }
    return(
        <ProductForm onSubmit={addProduct} title='Add-product' initialData={null}/>
    )
}

export default CreateProduct