import React from "react";
import '../Components/CSS/Main.scss';
import Img4 from "../Images/pic-1.jpg";
import Img5 from "../Images/pic-2.jpg";
import Img6 from "../Images/pic-3.jpg";


const MainPics = () => {
     return(
        <div className="Conpics">
        <div className="Mpic1" style={{backgroundImage: `url(${Img4})`}}></div> 
        
        <br/>
          <div className="Mh1">
            <h1>Expedition Reports</h1>
          </div>
          <br/>
          <div className="Mh2">
            <p>
            Explore our collection of captivating expedition reports that chronicle thrilling 
            </p>
          </div>
          <div >
          <br />
          <button className="ConpicsBtn">READ MORE</button>
          </div>
        </div>
     );

}


const MainPics2 = () => {
  return(
     <div className="Conpics">
     <div className="Mpic1" style={{backgroundImage: `url(${Img5})`}}></div> 
     
     <br/>
       <div className="Mh1">
         <h1>Expedition Reports</h1>
       </div>
       <br/>
       <div className="Mh2">
         <p>
         Explore our collection of captivating expedition reports that chronicle thrilling 
         </p>
       </div>
       <div >
       <br />
       <button className="ConpicsBtn">READ MORE</button>
       </div>
     </div>
  );

}



const MainPics3 = () => {
  return(
     <div className="Conpics">
     <div className="Mpic1" style={{backgroundImage: `url(${Img6})`}}></div> 
     
     <br/>
       <div className="Mh1">
         <h1>Expedition Reports</h1>
       </div>
       <br/>
       <div className="Mh2">
         <p>
         Explore our collection of captivating expedition reports that chronicle thrilling 
         </p>
       </div>
       <div >
       <br />
       <button className="ConpicsBtn">READ MORE</button>
       </div>
     </div>
  );

}




export  {MainPics , MainPics2,MainPics3};