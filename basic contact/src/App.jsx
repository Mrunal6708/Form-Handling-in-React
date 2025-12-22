import { useState } from 'react'
import './App.css'


function ContactForm(){
  const [fromData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) =>{
    const {name, value} = e.target;
    setFormData((prevData) =>({
      ...prevData,
      [name]: value
    }));
  };
  const hamdaleSubmit = (e) =>{
    e.preventDefault();
    console.log('Form Data Submitted:', fromData);

  };
  return(
      <form onSubmit={hamdaleSubmit} style={{maxWidth:"400px", margin:"0 auto"}}>
      <div>
        <label htmlFor="name">Name:</label>
        <input 
          type="text"
          id="name"
          name="name"
          value={fromData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input type="email"   
          id="email"
          name="email"
          value={fromData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="message">Message:</label>
        <textarea 
          id="message"
          name="message"
          value={fromData.message}
          onChange={handleChange}
          required
        ></textarea>
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}

export default function App() {
  return (
    <div className="App">
      <h1>Contact Us</h1>
      <ContactForm />
    </div>                      
  )
}
  