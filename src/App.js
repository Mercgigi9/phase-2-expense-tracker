import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Table from './components/Table'


function App() {
      const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        amount: 0
      });

      const [expenses, setExpenses] = useState([]);

      const {name, description, category, amount} = formData;



      const handleOnChange = (event) => {
    setFormData({...formData,[event.target.name] : event.target.value
      });
   };


     const handleSubmit = (event) => {
      event.preventDefault(); 
      setExpenses((initial)=> [...initial, {...formData, id: initial.length + 1}]);

      };
     
      
     
  return (

    <div className='container bg-primary'>
      <h1>Expense Tracker</h1>

      <div className='column'>
        <div className  ='col-4 border p-4 '>
          <form onSubmit={handleSubmit}> 
            <input name="name" value={formData.expenses} onChange ={handleOnChange} type="text" className="form-control form-control-sm my-1"  placeholder = "Enter Expense Name" arialabel =""/>
            <input name="description" value={formData.description} onChange ={handleOnChange} type="text" className="form-control form-control-sm my-1"  placeholder = " Enter Expense Description" arialabel =""/>
            <input name="category" value={formData.category} onChange ={handleOnChange} type="text" className="form-control form-control-sm my-1"  placeholder = "Enter Expense Category" arialabel =""/>
            <input name="amount" value={formData.amount} onChange ={handleOnChange} type="number" className="form-control form-control-sm my-1"  placeholder = "Enter Amount" arialabel =""/>
            <button type="submit">Add Expense</button>

            </form>
    

  
        
          </div>
      </div>

      <div className='col-8 border p-4 '>

        <Table expenses={expenses} />
        </div>
    </div>
   )   
}
export default App;
