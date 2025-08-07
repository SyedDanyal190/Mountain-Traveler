import React  from "react";
import '../Components/CSS/Main1.scss';
import Img1 from "../Images/main3-pic5.jpg";
import Img2 from "../Images/main3-pic1.jpg";
import Img3 from "../Images/main3-pic3.jpg";
import Img4 from "../Images/main3-pic4.jpg";



const Main3 = () => {

    return(
    <>
    <div className="Main3-Con">
     
        <div className="Main3-pic1" style={{ backgroundImage : `url(${Img1})` }}></div>
        <div className="Main3-pic1" style={{ backgroundImage : `url(${Img2})` }}></div>
    
        <div className="Main3-pic2" style={{ backgroundImage : `url(${Img3})` }}></div>
        <div className="Main3-pic2" style={{ backgroundImage : `url(${Img4})` }}  ></div>

    </div>
    </>
    );
}

export default Main3;