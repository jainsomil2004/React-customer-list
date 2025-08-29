import React, { useState }  from "react";
import "./index.css";

function CustomerList() {

  const[input,setInput] = useState('');
  const[items,setItems] = useState([])

  function handleChange(e){
    setInput(e.target.value)
  }
  function handleClick(e){
    e.preventDefault();
    if(input.length > 0){
      setItems([...items,input]);
    }
    setInput('');
  }

  return (
    <div className="mt-75 layout-column justify-content-center align-items-center">
      <section className="layout-row align-items-center justify-content-center">
        <input type="text" className="large" placeholder="Name" data-testid="app-input" value={input} onChange={handleChange}/>
        <button type="submit" className="ml-30" data-testid="submit-button" onClick={handleClick}>Add Customer</button>
      </section>

      <ul className="styled mt-50" data-testid="customer-list">
          {
            items.map((data,idx) => (
              <li className="slide-up-fade-in" data-testid="list-item1" key={idx} >
                {data}
                </li>
            ))
          }
      </ul>
    </div>
  );
}

export default CustomerList