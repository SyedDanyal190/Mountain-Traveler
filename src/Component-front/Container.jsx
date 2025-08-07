import React from "react";
import '../Components/CSS/Main.scss';
import Img1 from "../Images/mountain1.jpg";



const Container = () => {
    return(
    
   <div class="container" style={{
             backgroundImage: `url(${Img1})`, // Set the background image
     }}>
    <div className="centered ">
     <h1>Welcome to Mountain</h1>
     <h1>Expeditions Club!</h1>
     <p>Overseas Expeditions,uk Expeditions</p>
     <p>Priviate Guiding & Instruction</p>
     
    </div>
   </div>

    );
}

export default Container;
