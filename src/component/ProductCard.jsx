import React, { useState } from 'react'

function ProductCard({product, onUpdate}) {
    const [isEditing , setIsEditing] = useState(false);
    const [edited, setEdited] = useState({...product});

    function handleChange(e){
        const [name, value] = e.target;

        setEdited(prev => prev.map((p) => ({...prev, [name]: value })));
    }

    function handleSave(){
        onUpdate(edited);
        setIsEditing(false);
    }

  return (
    <div className='container'>
      <p><b>{product.name}</b></p>
        <p>Price:{product.price}</p>
        <p>{product.description}</p>
        <button onClick={() => setIsEditing(true)}>Edit</button>



    {isEditing && (  <div className='modal'>

        <h3>Edit Product</h3>
        <input type="text" name='name' value={edited.name} onChange={handleChange} placeholder='name'/>
        <br />
        <input type="text" name='price' value={edited.price} onChange={handleChange} placeholder='price'/>
        <br />
        <input type="text" name='description' value={edited.description} onChange={handleChange} placeholder='description' />

        <button onClick={handleSave}>save</button>
        <button onClick={() => setIsEditing(false)}>cancel</button>

    </div>)}
    </div>
  );
}

export default ProductCard
