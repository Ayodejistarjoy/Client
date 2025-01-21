import '../Styles/Homepage.css'
import { Link } from 'react-router-dom'

import Photo from  '../assets/Image/viaa.jpg'
import Apple from '../assets/Image/fineapple.jpg'
import Amazon from '../assets/Image/amazon.png'
import Ebay from '../assets/Image/ebay.jpeg'
import Google from '../assets/Image/Google.png'
import Sephora from '../assets/Image/front-gift-card.jpg'
import Razer from '../assets/Image/razer.jpeg'



const Homepage = () => {
  return (
    <>
   <div style={{display: 'flex', justifyContent: 'start', alignItems: 'center',}}>
        <div >
          <h3 style={{padding: '17% 0px 0px 5px', fontSize: '20px', color: '#000000',fontStyle: 'italic'}}>Welcome to the Card Checker!</h3>
          <p style={{borderBottom: '3px solid #000000', width: '10%', margin: '0px 0px 20px 5px'}}></p>
          <p style={{padding: '0px 0px 0px 5px', fontSize: '20px', color: '#000000',fontStyle: 'italic'}}>To check your card balance or recent activity, enter the card number and  code shown on your card.</p>
        </div>
</div>
      <div className='The-grid'>
        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
          <div>
          <Link to ={"/amazon"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Amazon} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/apple"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Apple} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/ebay"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Ebay} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/google"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Google} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/sephora"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Sephora} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/razer"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '350px', maxWidth: '100%'}} src= {Razer} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

        <div style={{border: '1px solid none', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0px'}}>
        <div>
          <Link to ={"/visa"} style={{color:"white", textDecoration:"none"}}>
            <img style={{width: '390px', maxWidth: '100%'}} src= {Photo} alt="" />
            <li style={{listStyle: 'none', fontStyle: 'italic', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20%',fontWeight:"bolder",color:"#000000"}}>Check Card Balance</li>
            </Link>
          </div>
        </div>

      </div>

      

    </>
  )
}

export default Homepage