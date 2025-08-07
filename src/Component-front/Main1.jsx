import React from "react";
import '../Components/CSS/Main.scss';
import Img2 from "../Images/snow-mountain.jpg";
import Img3  from "../Images/main-pic2.jpg";

const Main1 = () => {
    return(
        <>
      
           <div className="Main1">
           {/* <div className="Main1-pic1"  >
           <Img2 /> 
           </div> */}
 <div className="Main1-pic1"   style={{ backgroundImage: `url(${Img2})`, }}>

 <div className="centered-1">
     <h1>Expeditions Leaders</h1>
     <br />
     <p>From the towering peaks of Scotland to the serene beauty of the Lake District, our expert leader will guide you on unforgettable journ through some of the most iconic and challenging terrains in the UK. Whether you're an experienced mountaineer or  novice adventure tthe people a our leader's passion, knowledge, and commitment to safety will ensure that your expedition is not only exhilarating but also educational.Join us for an expedition like no other and discover the stunning beauty and rich history of the UK mountains under the guidance of our seasoned leader</p>
     
     
    </div>
   
 </div>

<div className="Main1-pic2"  style={{ backgroundImage: `url(${Img3})`,  }}></div>

           </div>

        
        </>
    );
}

export default Main1;
