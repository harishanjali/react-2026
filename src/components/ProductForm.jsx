import { useState,useEffect } from "react";

import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import FileInput from "./FileInput";

const ProductForm = ({onSubmit,title,initialData}) => {
    const [product, setProduct] = useState({
        pname: "",
        pprice: "",
        category: "",
        image: null,
        imageUrl:''
    });
    useEffect(() => {

        if (initialData) {
    
            setProduct({
                pname: initialData.pname,
                pprice: initialData.pprice,
                category: initialData.category,
                image: null,
                imageUrl: initialData.image
            });
    
        }
    
    }, [initialData]);

    const categories = [
        { id: 1, name: "Home/Furniture" },
        { id: 2, name: "Electronics" },
        { id: 3, name: "Groceries" }
    ];

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setProduct(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit(product)
    };

    return (

        <div className="container py-5">

            <div className="card shadow-lg rounded-4">

                <div className="card-header bg-primary text-white">
                    <h3>{title?? ''}</h3>
                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <FormInput
                            label="Product Name"
                            placeholder="Enter Product Name"
                            name="pname"
                            value={product.pname??''}
                            onChange={handleChange}
                            icon="bi bi-box"
                        />

                        <FormInput
                            label="Price"
                            type="number"
                            placeholder="Enter Price"
                            name="pprice"
                            value={product.pprice??''}
                            onChange={handleChange}
                            icon="bi bi-currency-rupee"
                        />

                        <FormSelect
                            label="Category"
                            name="category"
                            value={product.category??''}
                            onChange={handleChange}
                            options={categories}
                        />

                        <FileInput
                            label="Product Image"
                            accept="image/*"
                            name="image"
                            onChange={handleChange}
                        /><span className="mt-2">Exisited image --- {product.imageUrl??''}</span>

                        <button
                            className="btn btn-primary w-100 py-2 mt-2" type="submit"
                        >
                            {title=='Add-product'?'add product':'Update Product'}
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
};

export default ProductForm;