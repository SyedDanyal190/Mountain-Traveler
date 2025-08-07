import React from "react";
import '../Components/CSS/Main.scss';


const About = () => {
return(
    <>
        <div className="About"><h1>About us</h1></div>
      
        <div className="AboutBelow-Con1">
         <p>Welcome to the United Kingdom's diverse and breathtaking mountain challenges! Whether you're an experienced mountaineer seeking new heights or a novice adventurer looking to embark on your first alpine journey, the UK offers a rich tapestry of mountainous terrain to explore.</p>
         <p>Nestled within the heart of the British Isles, the UK boasts a diverse range of mountain landscapes, from the rugged peaks of the Scottish Highlands to the rolling hills of Wales and the picturesque Lake District in England. Each region offers its unique charm and allure, promising an unforgettable experience for all mountain enthusiasts.</p>
         <br />
        </div>
        <div className="AboutBelow-Con2">
        <div className="AboutBelow-Con2-p">
        <p>Wales, on the other hand, offers a captivating mix of jagged mountain ranges and serene valleys. Snowdonia, with its iconic Mount Snowdon, is a favorite among hikers and climbers alike.</p>
        </div>
        <div className="AboutBelow-Con2-btn">
         <button className="Btn">
            READ MORE
         </button>
        </div>
        </div>
    </>
);

}

export default About;