import '../css/productcard.css'

const ProductCard = (props)=>{
    const {prdData} = props
    const {pname,pprice,image} = prdData
    // console.log(pname)
    return(
            <div className="card me-4 mb-4 product-card flex-end" style={{width: '18rem'}}>
                <img src={image&&'http://127.0.0.1:8000'+image} className="card-img-top product-image" alt="..."/>
                <div className="card-body">
                    <p className="card-text">Product Name: {pname}</p>
                    <p className="card-text">Product Price: Rs.{pprice}</p>
                    <a href="#" className="btn btn-primary">Product Details</a>
                </div>
            </div>
    )
}
export default ProductCard