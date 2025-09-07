import React, { useState } from 'react'

function Updating() {

    const [products, setproducts] = useState(
        [
            {
                name: "Apple",
                price: 300,
                Description: "Fruits"
            }
        ]
    );

    function handleClick(e){
        const newValue = e.target.value;

        setproducts(prev => prev.map( (item , index) =>
        
            index === 0 ? {...item, name: newValue} : item
        ))
    }


    return (
        <div>
                <input type="text" value={products[0].price} onChange={handleClick} />
                {products.map( p =>(

                    <span key={p.name}>
                        <p>{p.name}</p>
                        <p>{p.price}</p>
                        <p>{p.Description}</p>
                    </span>
                    
                ))}
        </div>
    )
}

export default Updating
