import React, { useEffect, useState } from 'react'
import { useAddPetiphorMutation, useUpdatePetiphorMutation, useGetByIdPetiphorQuery, }
    from "../app/productApiSlice";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from 'primereact/button';
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";

function AddUpdateComponent() {
    const [addItem, { isLoading, error }] = useAddPetiphorMutation()
    const [updateItem] = useUpdatePetiphorMutation()

    const navigate = useNavigate();
    const { id } = useParams();

    const {
        data: product,
        isLoading: isProductLoading,
        isError: isProductError,
    } = useGetByIdPetiphorQuery(id, { skip: !id });



    
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        imageUrl: ''
    })

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                price: product.price || '',
                imageUrl: product.imageUrl || ''
            });
        }
    }, [product]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            if (id) {
                updateItem({ id, data: formData });
                console.log("formData", formData);

            } else {
                addItem(formData).unwrap();
            }
            navigate('/product');
        } catch (err) {
            console.error("שגיאה בשליחה:", err);
        }
    }

    return (
        < form 
         onSubmit={handleSubmit}
           style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        padding: '2rem',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: 'white',
        minWidth: '300px',
        alignItems: 'center'
      }} >
            <FloatLabel>
                <InputText
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{ width: '250px' }}
                />
                <label htmlFor="name">namePatiphor</label>
            </FloatLabel>

                 <FloatLabel>
                <InputText
                    //   id="password"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    
                    style={{ width: '250px' }}
                />
                <label htmlFor="price">pricePatiphor</label>
            </FloatLabel>
                  <FloatLabel>
                <InputText
                    //   id="password"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    required
                   
                    style={{ width: '250px' }}
                />
                <label htmlFor="imageUrl">imagePatiphor</label>
            </FloatLabel>
        
            <Button

                label={id ? "עדכן" : "הוסף"}
                type="submit"
                className="w-full"
                style={{
                    backgroundColor: '#D4AF37', // זהב
                    color: 'black',
                    border: 'none',
                    fontWeight: '600',
                }}
            />
            {error && <p>שגיאה:{error.data?.message} </p>}
        </form >
    )
}

export default AddUpdateComponent