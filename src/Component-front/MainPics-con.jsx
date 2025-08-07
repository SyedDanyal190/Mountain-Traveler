import React from "react";
import '../Components/CSS/Main.scss';
import {MainPics,MainPics2,MainPics3} from "./MainPics";

const MainPicsCon = () => {
    return(
      <>
      <div  className="MainPicsCon">
       <MainPics />
       <MainPics2 />
       <MainPics3 />
      </div>
      </>
    );

}

export default MainPicsCon;