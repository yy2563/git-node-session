import React, { } from 'react'
// import { useNavigate } from "react-router-dom";
// import { navigate, useParams } from "react-router-dom";
import { useDeletePetiphorCartMutation, useGetAllShoppingCartQuery, useAddPetiphorCartMutation } from "../app/addToCartApiSlice";
import { Button } from 'primereact/button';
// import { useNavigate } from 'react-router-dom';

function GetCartComponent() {
  const [deleteItem] = useDeletePetiphorCartMutation();
  const { data: petiphorsCarts = [], isLoading, isError } = useGetAllShoppingCartQuery();
  const [addToCart] = useAddPetiphorCartMutation();


  const handleDelete = async (_id,fullDelete) => {
    console.log("_id", _id);
    try {
      await deleteItem({productId:_id,fullDelete} );
      console.log("פריט נמחק בהצלחה");

    } catch (err) {
      console.error("שגיאה במחיקה:", err);
    }
  };

  const handleAddToCart = async (product) => {
    const productId  = product;
    try {
      const res = await addToCart({ productId })
      console.log(" נוסף לסל:", res.message);
    } catch (err) {
      console.error(" שגיאה בהוספה לסל:", err?.data?.message || err.message);
    }
  };



  if (isLoading) return <p>טוען...</p>;
  console.log("petiphorsCarts", petiphorsCarts);
  if (isError) return <p style={{ color: 'red' }}>שגיאה בטעינה</p>;





  return (
    <div
  
      style={{
        // height: '70vh',               
        display: 'flex',
        justifyContent: 'center',   
        alignItems: 'center',         
        flexDirection: 'column',      
        fontFamily: "'Courier New', monospace", 
        
        margin: '0 auto',
        padding: '1rem',
      }}
    >

      <h2 className="text-2xl font-bold mb-4 textAlign-center">סל קניות</h2>

      {petiphorsCarts.map((item) => (
        <div
          key={item?.product?._id}
          className="p-4 rounded-lg shadow-md flex items-center"
          style={{
          
            border: '1px solid #D4AF37',
            borderRadius: '10px',
            backgroundColor: 'white',
            textAlign: 'center',
            gap: '30px',
            width: "70%",
            marginBottom: "10px"
          }}
        >
          <div className="flex flex-col text-right flex-1">
            <img
              src={item?.product?.imageUrl ? `../../${item?.product.imageUrl}.jpg` : '/1.jpg'}
              alt={item.product?.name}
              className="rounded mb-4 ml-auto"
              style={{ objectFit: 'cover', height: '200px', width: '100%', maxWidth: '300px' }}
            />
            <div className="text-xl font-semibold mb-1"
              style={{
                color: 'black',
                fontFamily: '"Comic Sans MS", cursive',   
                textAlign: "center"
              }}
            >{item?.product?.name}</div>
            <div className="text-md mb-1">מחיר: ₪{item?.product?.price}</div>
            <div className="text-md mb-3">כמות: {item?.amount}</div>
            <div className="flex gap-2">
              <Button
                icon="pi pi-plus"
                onClick={() => handleAddToCart(item?.product?._id)}
                style={{
                  backgroundColor: '#D4AF37',
                  color: 'black',
                  border: 'none',
                  fontWeight: '600',
                }}
              />
              <Button
                label=""
                icon="pi pi-trash"
                onClick={() => handleDelete(item?._id,true)}
                className="p-button-secondary"

              />
              <Button
                icon="pi pi-minus"
                onClick={() => handleDelete(item?._id,false)}
                className="p-button-secondary"
                style={{
                  backgroundColor: '#D4AF37',
                  color: 'black',
                  border: 'none',
                  fontWeight: '600',
                }}
              />

            </div>
          </div>
        </div>
      ))}
    </div>
  );
 
}

export default GetCartComponent

