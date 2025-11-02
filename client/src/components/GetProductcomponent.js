import {
  useGetPetiphorQuery,
  useDeletePetiphorMutation
} from "../app/productApiSlice";
import { useNavigate } from "react-router-dom";

import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';

function GetProductComponent() {
  const { data: petiphors = [], isError, isLoading } = useGetPetiphorQuery();
  const [deletePetiphor] = useDeletePetiphorMutation();
  const navigate = useNavigate();

  const handleDelete = (_id) => {
    deletePetiphor(_id);
  };

  if (isLoading) return <p>טוען...</p>;
  if (isError) return <p style={{ color: 'red' }}>שגיאה בטעינה</p>;

  const renderGridItem = (products) => (
    <div
      key={products._id}
      className="col-12 sm:col-6 md:col-4 lg:col-3"
      style={{ padding: '8px' }} 
    >
      <div
        className="rounded-lg shadow-md h-full flex flex-col items-center text-center"
        style={{
          backgroundColor: 'white',
          border: '1px solid #D4AF37',  
          padding: '10px',            
          textAlign: "center"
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

        <Button
          label=""
          icon="pi pi-trash"
          onClick={() => handleDelete(products._id)}
          className="w-full"
          style={{
            backgroundColor: '#D4AF37', // זהב
            color: 'black',
            borderColor: 'black',
            fontWeight: '600',
          }}
        />
        <Button
          label=""
          icon="pi pi-pencil"
          onClick={() => navigate(`/product/update/${products._id}`)}
          className="w-full"
          style={{
            backgroundColor: '#D4AF37', // זהב
            color: 'black',
            borderColor: 'black',
            fontWeight: '600',
            textAlign: "center"
          }}
        />
      </div>
    </div>
  );
  const renderProducts = () => {

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {petiphors.map(renderGridItem)}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <Button
          label="הוסף מוצר חדש"
          icon="pi pi-plus"
          className="w-full"
          onClick={() => navigate('/product/add')}
          style={{
            backgroundColor: '#D4AF37', // זהב
            color: 'black',
            borderColor: 'black',
            fontWeight: '600',
            textAlign: "center"
          }}
        />
        <div>

        </div>
      </div>
      {renderProducts()}
    </div>
  );

}

export default GetProductComponent;
