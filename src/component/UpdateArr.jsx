import React, { useState } from 'react'

function UpdateArr() {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  function handleAddCar(){
    const newCar = {
      Year:carYear,
      Make:carMake,
      Model:carModel
    }

    setCars(c =>[...c, newCar] );

    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");


  }

  function handleRemoveCar(index){
   setCars(c => c.filter((car, i ) => i !== index))
  }

  function handleYearChange(event){
    setCarYear(event.target.value)
  }
  function handleCarMake(event){
    setCarMake(event.target.value)
  }

  function handleCarModel(event){
    setCarModel(event.target.value)
  }

  return (
    <div className='UpdateArr'>
      <ul>
        {cars.map((car , index) => (
          <li className='cursor-pointer' key={index}>
              {car.Year} {car.Make} {car.Model}
              <button onClick={() => handleRemoveCar(index)}>Remove</button>
          </li>
        ))}
      </ul>

      {/* input fields */}
      <input type="number" value={carYear} onChange={handleYearChange} />
      <input type="text" value={carMake}  onChange={handleCarMake}/>
      <input type="text" value={carModel} onChange={handleCarModel} />
      <button onClick={handleAddCar}>Add Car</button>
    </div>
  )
}

export default UpdateArr
 