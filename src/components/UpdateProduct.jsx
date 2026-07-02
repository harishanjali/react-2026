import ProductForm from "./ProductForm"
import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useNavigate,useLocation } from "react-router-dom"
const UpdateProduct = ()=>{
    const [productDetails,setProduct] = useState({})
    const {id}=useParams()
    let navigate = useNavigate()
    const location = useLocation()
    let currentPage = location.state?.currentPage || ''
    useEffect(()=>{
        let url = `http://127.0.0.1:8000/api/products/${id}`
        axios.get(url).then((res)=>{
            console.log(res)
            setProduct(res.data)
        }).catch((err)=>{
            console.log(err)
        })
    },[])
    const updatePrdct = (product)=>{
        let url = `http://127.0.0.1:8000/api/products/${id}/`
        let config = {"headers":{
            "Content-Type":"multipart/form-data"
        }}
        axios.put(url,product,config).then((res)=>{
            console.log(res)
            navigate('/view',{state:{
                currentPage
            }})
        }).catch((err)=>{
            console.log(err)
        })
    }
    return(
        <ProductForm onSubmit={updatePrdct} title='Update-Product' initialData={productDetails}/>
    )
}

export default UpdateProduct