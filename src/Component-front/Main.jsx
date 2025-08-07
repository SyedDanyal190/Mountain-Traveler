import React from "react";
import '../Components/CSS/Main.scss';
import About from "./About";
import Container from "./Container";
import Main1 from "./Main1";
import MainPicsCon from "./MainPics-con";
import Main2 from "./Main2";
import Main3 from "./Main3";
import Main4 from "./Main4";
import Footer from "./Footer";


const Main = () => {
   return(
  <>
  <div className="Main">
 
<Container />
  </div>
    
<div className=" Vertical-line "></div>

<About />
<Main1 />
<MainPicsCon />

{/* <div className="gg" >sasgagh</div> */}
<Main2 />
<Main3 />


<Main4 />
<Footer />
</>

   );

} 


export default Main;