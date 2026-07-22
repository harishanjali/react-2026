import { useEffect,useState,useRef } from "react"
import axios from "axios"
import ProductCard from "./ProductCard"
import Spinner from "./spinner"
import { useLocation } from "react-router-dom"
import { useAuth } from "../context/Authcontext"
const ProductView = ()=>{
    const location = useLocation()
    const [loading,setLoad] = useState(true)
    const [currenturl, setCurrentUrl] = useState(
        location.state?.currentPage || "http://127.0.0.1:8000/api/products"
    );
    let [data,setData] = useState([])
    const next = useRef(null)
    const prev = useRef(null)
    const {token} = useAuth()
    // let currentPage = location.state?.currentPage || 'http://127.0.0.1:8000/api/products'
    useEffect(()=>{
        setLoad(true)
        let config = {"headers":{
            "Authorization":"Bearer "+ token
        }}
        setTimeout(()=>{
            // let url = 'http://127.0.0.1:8000/api/products'
            axios.get(currenturl,config).then((resp)=>{
            console.log(resp.data.results)
            next.current = resp.data.next
            prev.current = resp.data.previous
            setData(resp.data.results)
        }).catch((err)=>{
            console.log(err)
        }).finally(()=>{
            setLoad(false)
        })
        },1000)
        
    },[currenturl])
    const nextUrl = ()=>{
        console.log(next.current)
        if(next.current!==null){
            setCurrentUrl(next.current)
        }
        
    }
    const prevUrl = ()=>{
        if (prev.current !==null){
            setCurrentUrl(prev.current)
        }

    }
    return(
        <div>
            {loading && <Spinner/>}
            <h1>Product View</h1>
            <p>List of products</p>
            <div className="d-flex flex-row flex-wrap">
                {
                    data.map((each)=>{
                        return(
                            <ProductCard prdData={each} key={each.id} currentPage={currenturl}/>
                        )
                        
                    })
                }
            </div>
            <div className="d-flex justify-content-center">
            <button type="button" class="btn btn-primary btn-lg me-4" onClick={prevUrl}>Previous</button>
            <button type="button" class="btn btn-primary btn-lg" onClick={nextUrl}>Next</button>
            </div>
        </div>
    )
}

export default ProductView