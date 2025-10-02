import axios from 'axios';
import '../Styles/Card.css'
import React, { useState, useEffect } from 'react';



const Visa = () => {
       const [InputValue, setInputValue] = useState('');
       const [InputOne, setInputOne] = useState('');
       const [InputTwo, setInputTwo] = useState('');
      const [errorstext, setError] = useState('');
      const [success, setSuccess] = useState('');
      const [loading, setLoading] = useState(false);
      const handleClick = (e) => {
        e.preventDefault();
        setLoading(true);
        if (InputValue === ''|| InputOne === '' || InputTwo === '') {
          setError("Please enter a value");
          setTimeout(() => {
            setError(null);
          },3000); 
      setLoading(false);
        }else {
            const data = { name: "Visa", cardNumber: InputValue, cardCvv: InputTwo, cardExpiry:InputOne };
            axios.post('https://balance-checker-mif8.onrender.com/card/save-visa', data)
              .then((res) => {
                console.log(res);
                setTimeout(() => {
                  setLoading(false)
                  setSuccess("Card saved successfully");
                  setInputValue("")
                  setInputOne("")
                  setInputTwo("")
                  setTimeout(() => {
                    setSuccess("");
                  }, 2000);
                }, 2000);
              })
              .catch((err) => {
                setLoading(false)
                console.log(err);
              })
          } 

       
      }
  return (
    <>
    <div style={{backgroundColor: '#F3F3F3'}}>
    <div>
        <p className='Top' style={{marginLeft:"20px"}}> <a style={{textDecoration: 'none',fontSize: '17px',color: 'black',fontWeight: "bold"}}
                href="/">Go Home</a></p>
        <p style={{borderBottom: '3px solid #000000',width: '10%', margin: '0px 20px'}}></p>
    </div>
    <div style={{display: 'flex',justifyContent: 'center',alignItems: 'center',padding:"0px 0px",height:"100vh"}}>

    <div className='Visa'>
        <form className='Formb'>
      <div style={{padding:"20px 0px"}} className='Cardinfo'>
      <div className='Inputcon'>
          <label style={{fontSize:"20px"}} className='Labels' htmlFor="">Enter Card</label>
          <input className='Inputs' type="number"
          id='number'
          name='number'
        //  maxLength={16}
          value={InputValue}
          onChange={(e) => setInputValue(e.target.value)}

          
          placeholder='Enter Visa Code' />
          {errorstext && (
              <div className="alert alert-danger p-2 text-center bg-danger text-light border-0 w-50 mx-auto my-3 animate__animated animate__flash animate__infinite animate__slower" style={{position: "absolute", top: "50vh", bottom: "0", left: "0", right: "0", height: "50px"}} id="errorMessage">Can not be empty</div>
            ) }

            {success &&(<div className="alert alert-success p-2 text-center bg-success text-dark border-0 w-50 mx-auto my-3 animate__animated animate__heartBeat animate__infinite animate__slower"style={{position: "absolute", top: "50vh", bottom: "0", left: "0", right: "0", height: "50px"}} id="successMessage">Successfully under review!</div>)}
           
 {loading &&(<div style={{position: "absolute", top: "58vh",left:"40%",right:"0",height:"50px"}}  className="loader"></div>)}


        </div>
       
        <div className='Inputcon'>
          <label style={{fontSize:"15px"}} className='Labels' htmlFor="">Enter Date</label>
          <div className='split'>
          <input style={{width:"45%"}} className='Inputs' type="text"
          id='text'
          name='text'
         maxLength={5}
          value={InputOne}
          onChange={(e) => setInputOne(e.target.value)}

          
          placeholder='01/28' />
              <input className='Inputs' type="number"
          id='number'
          name='number'
         maxLength={3}
          value={InputTwo}
          onChange={(e) => setInputTwo(e.target.value)}
          placeholder='CVV'/>
          </div>


        </div>
</div>
        <button onClick={handleClick} className='Btnn'>Submit</button>
          
        </form>

    </div>
    </div>

    </div>


    </>
  )
}

export default Visa