import React from "react";
import '../Components/CSS/Main1.scss';
import Img2 from "../Images/snow-mountain.jpg";


const Main2 = () => {
    return(
        <>
      
           <div className="Main2">
       
 <div className="Main2-pic1"   style={{ backgroundImage: `url(${Img2})`, }}>

 <div className="centered-2">
     <h1>Our  Leaders</h1>
     <br />
     <p  style={{margin:"0px 10px"}}>On every expedition, the number of participants is kept to a level to enable the highest quality to be maintained. We do not want to be that company where you become a number or even a blur after the expedition has finished, so we have a strict cut off point to ensure that our groups never become too big.
     </p>
     <br />
     <p style={{margin:"0px 17px"}}>
      We strongly believe that by doing this our Mountain Expeditions Leaders are able to provide a more personalised service and we find that group dynamics work much better than when travelling in high numbers. Therefore, your success rate and enjoyment increases immeasurably</p>
     
     
    </div>
   
 </div>

           </div>

        
        </>
    );
}

export default Main2;
