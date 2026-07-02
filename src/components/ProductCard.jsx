import '../css/productcard.css'
import { Link } from 'react-router-dom'
const ProductCard = (props)=>{
    const {prdData,currentPage} = props
    const {pname,pprice,image,id} = prdData
    // console.log(pname)
    return(
            <div className="card me-4 mb-4 product-card flex-end" style={{width: '18rem'}}>
                <Link to={`/update/${id}`} state={{currentPage}}>
                    <img src={image&&'http://127.0.0.1:8000'+image} className="card-img-top product-image" alt="..."/>
                </Link>
                <div className="card-body">
                    <p className="card-text">Product Name: {pname}</p>
                    <p className="card-text">Product Price: Rs.{pprice}</p>
                    <a href="#" className="btn btn-primary">Product Details</a>
                </div>
            </div>
    )
}
export default ProductCard