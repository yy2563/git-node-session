// import React, { useState } from 'react';
import { useGetPetiphorQuery } from '../app/productApiSlice';
import { useAddPetiphorCartMutation } from '../app/addToCartApiSlice';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';


const AddToCart = () => {
  const navigate = useNavigate();

  const { data: products = [], isLoading, isError } = useGetPetiphorQuery();
  const [addToCart] = useAddPetiphorCartMutation();

  const handleAddToCart = (product) => {
    console.log("handleAddToCart", product);
    const productId = product._id;
    alert(" הוסף לסל")
    addToCart({ productId });
  };

  const handleNavigateToCart = () => {
    navigate('/product/user/shoppingcart');
  };

  if (isLoading) return <p>טוען...</p>;
  if (isError) return <p>שגיאה בטעינת המוצרים</p>;

  const renderGridItem = (products) => (
    <div
      key={products._id}
      className="col-12 sm:col-6 md:col-4 lg:col-3"
      style={{ padding: '7px' }}
    >
      <div
        className="rounded-lg shadow-md h-full flex flex-col items-center text-center"
        style={{
          backgroundColor: 'white',
          border: '1px solid #D4AF37',
          padding: '10px',
          textAlign: 'center'
        }}
      >
        <img
          src={products.imageUrl ? `../../${products.imageUrl}.jpg` : '/1.jpg'}
          alt={products.name}
          className="rounded mb-4"
          style={{ objectFit: 'cover', height: '200px', width: '100%', maxWidth: '300px' }}
        />
        <div className="text-xl font-bold mb-2">{products.name}</div>
        <div className="text-md mb-2">מחיר: ₪{products.price}</div>
        <Rating value={products.rating} readOnly cancel={false} className="mb-4" />
        <Button
          label=" "
          icon="pi pi-cart-plus"
          onClick={() => handleAddToCart(products)}
          className="w-full"
          style={{
            backgroundColor: '#D4AF37', // זהב
            color: 'black',
            border: 'none',
            fontWeight: '600',
          }}
        />
      </div>
    </div>
  );
  const renderProducts = () => {

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {products.map(renderGridItem)}
      </div>
    );
  };

  return (
    <div>
      <div 
      
      style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', textAlign: "center" }}>
        <h1></h1>
        <Button
          label=" לסל הקניות"
          icon="pi pi-cart-plus"
          onClick={handleNavigateToCart}
          className="w-full"
          style={{
            backgroundColor: '#D4AF37', // זהב
            color: 'black',
            border: 'none',
            fontWeight: '600',
            // textAlign:"center"
          }}
        />
        <div>
        </div>
      </div>
      {renderProducts()}
    </div>
  );
};

export default AddToCart;


