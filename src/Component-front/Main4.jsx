import React  from "react";
import '../Components/CSS/Main1.scss';
import Img9 from "../Images/contact.jpg";

const Main4 = () => {
    return(
        <>
           <div className="Main4">
            <div className="Main4-Con" style={{backgroundImage : `url(${Img9})`,}}>
 <div className="About2"><h1>About us</h1></div>

 <div className=" Vertical-line2" ></div>      

        <div className="AboutBelow2-Con1">
         <p>Welcome to the United Kingdom's diverse and breathtaking mountain challenges! Whether you're an experienced mountaineer seeking new heights or a novice adventurer looking to embark on your first alpine journey, the UK offers a rich tapestry of mountainous terrain to explore.</p>
        
            <form>
                <input type="text" placeholder="Enter Tour Name" />
          
                <input type="email" placeholder="Enter a valid email address" />
          
                <textarea type="text"  placeholder="Enter Your message" />
            </form>
         
         <br />
        </div>
        <div className="AboutBelow2-Con2">
        <div className="AboutBelow2-Con2-p">
        <p>Wales, on the other hand, offers a captivating mix of jagged mountain ranges and serene valleys. Snowdonia, with its iconic Mount Snowdon, is a favorite among hikers and climbers alike.</p>
        </div>
        <div className="AboutBelow2-Con2-btn2">
         <button className="Btn2" >
            READ MORE
         </button>
        </div>
        </div>  
        </div>
        </div>
        </>
    );
}

export default Main4;