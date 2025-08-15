import React, { useState, useRef, useEffect } from "react";
import starGreen from './resources/StarGreen.svg';
import mionna from './resources/MIONNA.svg';
import star from './resources/Star.svg';
import mionnaPhoto from './resources/aboutMePhoto.png';
import myTitle from './resources/myTitle.svg';
import canva from './resources/skills resources/canva.svg';
import csp from './resources/skills resources/clip studio paint.svg';
import figma from './resources/skills resources/figma.svg';
import medibang from './resources/skills resources/medibang.svg';
import procreate from './resources/skills resources/procreate.svg';
import proj1 from './resources/proj1 resources/proj1.png';
import caseStudy from './resources/proj1 resources/sojournCaseStudy.svg';
import proj2 from './resources/proj2 resources/proj2.png';
import design1 from './resources/proj2 resources/mionna1.png';
import design2 from './resources/proj2 resources/mionna2.png';
import design3 from './resources/proj2 resources/mionna3.png';
import design4 from './resources/proj2 resources/mionna4.png';
import design5 from './resources/proj2 resources/mionna5.png';
import design6 from './resources/proj2 resources/mionna6.png';
import design7 from './resources/proj2 resources/mionna7.png';
import proj3 from './resources/proj3 resources/proj3.png';
import tala from './resources/proj3 resources/tala.png';
import talaRef from './resources/proj3 resources/tala reference sheet.png';
import facebook from './resources/facebookLogo.svg';
import mail from './resources/mailLogo.svg';
import './App.css';

function App() {

    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Thank you for contacting me!");
        event.target.reset();
    };

    //For navigation animation
    const [highlightStyle, setHighlightStyle] = useState({});
    const navRef = useRef(null);

    const moveHighlight = (target) => {
        if (target) {
        const { offsetLeft, offsetWidth } = target;
        setHighlightStyle({
            left: offsetLeft + "px",
            width: offsetWidth + "px",
        });
        }
    };

    useEffect(() => {
        // Set initial highlight position to the active link
        const activeLink = navRef.current.querySelector(".nav-link.active");
        moveHighlight(activeLink);
    }, []);

    //for color change
    const [active, setActive] = useState(false);

  return (
    <div className="App">
        {/*Navigation bar*/}
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <a className="navbar-brand" href="#home"><img src={mionna} alt="Mionna"/></a>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup" ref={navRef}
          onMouseLeave={() => {
            // Return to active link when mouse leaves the navbar
            const activeLink = navRef.current.querySelector(".nav-link.active"); moveHighlight(activeLink);}}>
              <div className="navbar-nav">
              <span className="nav-highlight" style={highlightStyle}></span>
              <a className="nav-item nav-link" href="#home" onMouseEnter={(e) => moveHighlight(e.target)}>Home</a>
              <a className="nav-item nav-link" href="#aboutMe" onMouseEnter={(e) => moveHighlight(e.target)}>About Me</a>
              <a className="nav-item nav-link" href="#portfolioSection" onMouseEnter={(e) => moveHighlight(e.target)}>Portfolio</a>
              <a className="nav-item nav-link active" href="#contactSection" onMouseEnter={(e) => moveHighlight(e.target)}>Contact Me</a>
              </div>
          </div>
        </nav>

        {/*HOME SECTION*/}
        <section id="home">
          <div className="homeTxtCotainer">
              <div className="homeHeader">
                  <h1>PORTFOLIO</h1>
              </div>
              <div className="homeBody">
                  <div className="myName">
                      <h2>Mariah</h2>
                  </div>
                  <div className="starElement">
                      <img src={starGreen} alt="star"/>
                  </div>
                  <div className="homeMyTitle">
                      <h2>Digital Artist</h2>
                  </div>
              </div>
          </div>
        </section>

        {/*ABOUT ME SECTION*/}
        <section id="aboutMe">
        
          <div className="aboutMeContainer">
            
            <div className="aboutContainer">
                
                <div className="greetingContainer">
                    <div className="greeting">
                        <h1>Hello, I'm <span className="name">Mariah</span>!</h1>
                    </div>
                </div>
                
                <div className="contentContainer">

                    
                    <div className="informationContainer">

                        <div className="description">
                            <p>I’m a self-taught digital artist who enjoys drawing as a hobby, focusing on digital illustration, character design, and occasional UI design to bring creativity to life.</p>
                        </div>

                        <div className="educationInfo">
                            <div className="educationTitle">
                                <h1>EDUCATION</h1>  
                            </div>
                            <div className="educationPresent">
                                <div className="eduHeader1">
                                    <div className="star">
                                        <img src={star} alt="star"/>
                                    </div>
                                    <div className="collegeYear">
                                        <h1>2023 - PRESENT</h1>
                                    </div>
                                    
                                </div>
                                <div className="eduPresInfo">
                                    <div className="section1Line"></div>
                                    <div className="section1Deets">
                                        <h2>De La Salle Lipa</h2>
                                        <p>BS Computer Science Undergrad</p>
                                    </div>
                                    
                                </div>
                                
                            </div>

                            <div className="eduHighSchool">
                                <div className="eduHeader1">
                                    <div className="star">
                                        <img src={star} alt="star"/>
                                    </div>
                                    <div className="shsYear">
                                        <h1>2017 - 2023</h1>
                                    </div>
                                    
                                </div>
                                <div className="eduHSInfo">
                                    <div className="section1Line"></div>
                                    <div className="section1Deets">
                                        <h2>Philippine Science High School</h2>
                                        <p>Senior High School Graduate</p>
                                    </div>
                                    
                                </div>
                                
                            </div>
                        </div>

                        <div className="skillSection">
                            <div className="skillContainer">
                                <div className="skillHeader">
                                    <img src={star} alt="star"/>
                                    <h1>SOFTWARES</h1>
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="softwareLogosContainer">
                                    <div className="logoSkills">
                                        <img src={canva} alt="Canva Logo"/>
                                    </div>
                                    <div className="logoSkills">
                                        <img src={csp} alt="Clip Studio Paint Logo"/>
                                    </div>
                                    <div className="logoSkills">
                                        <img src={figma} alt="Figma Logo"/>
                                    </div>
                                    <div className="logoSkills">
                                        <img src={medibang} alt="Medibang"/>
                                    </div>
                                    <div className="logoSkills">
                                        <img src={procreate} alt="Procreate"/>
                                    </div>

                                </div>
                                
                            </div>

                            <div className="skillContainer">
                                <div className="skillHeader">
                                    <img src={star} alt="star"/>
                                    <h1>SKILLS</h1>
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="skillListContainer">
                                    <h2 className="skillList">HTML</h2>
                                    <h2 className="skillList">C++</h2>
                                    <h2 className="skillList">CSS</h2>
                                    <h2 className="skillList">Python</h2>
                                </div>
                                
                            </div>
                        </div>

                    </div>


                    <div className="experience">
                        <div className="experienceTitle">
                            <h1>EXPERIENCE</h1>
                        </div>
                        <div className="expSection1">
                            <div className="expSec1Header">
                                <div className="star1">
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="exp1Position">
                                    <h1>Digital Media Officer</h1>
                                </div>
                            </div>
                        
                            <div className="expSec1Info">
                                <div className="exSection1Line"></div>
                                        <div className="section1Deets">
                                            <h2>Developers Society</h2>
                                            <p>De La Salle Lipa Organization</p>
                                            <h3 className="expYear">2025 - Present</h3>
                                        </div>
                            </div>

                        </div>
                        
                        <div className="expSection1">
                            <div className="expSec1Header">
                                <div className="star1">
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="exp1Position">
                                    <h1>Committee Artist</h1>
                                </div>
                            </div>
                        
                            <div className="expSec1Info">
                                <div className="exSection1Line"></div>
                                        <div className="section1Deets">
                                            <h2>LAVOXA Group of Publications</h2>
                                            <p>De La Salle Lipa Organization</p>
                                            <h3 className="expYear">2023 - 2024</h3>
                                        </div>
                            </div>

                        </div>

                        <div className="expSection1">
                            <div className="expSec1Header">
                                <div className="star1">
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="exp1Position">
                                    <h1>GAD Committee Member</h1>
                                </div>
                            </div>
                        
                            <div className="expSec1Info">
                                <div className="exSection1Line"></div>
                                        <div className="section1Deets">
                                            <h2>PSHS-SRC Model United Nations</h2>
                                            <p>PSHS-SRC Organization</p>
                                            <h3 className="expYear">2021 - 2023</h3>
                                        </div>
                            </div>

                        </div>

                        <div className="expSection1">
                            <div className="expSec1Header">
                                <div className="star1">
                                    <img src={star} alt="star"/>
                                </div>
                                <div className="exp1Position">
                                    <h1>GAD Committee Member</h1>
                                </div>
                            </div>
                        
                            <div className="expSec1Info">
                                <div className="exSection1Line"></div>
                                        <div className="section1Deets">
                                            <h2>PSHS-SRC Grad Committee</h2>
                                            <p>PSHS-SRC Organization</p>
                                            <h3 className="expYear">2022 - 2023</h3>
                                        </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            
            <div className="photoContainer">

                <div className="photo">
                    <img src={mionnaPhoto} alt="Mionna"/>
                </div>

                <div className="title">
                    <img src={myTitle} alt="Digital Artist" />
                </div>

            </div>
          </div>

        </section>
      
        {/*PORTFOLIO SECTION*/}
        <section id="portfolioSection">
            <div className="portContentContainer">
                <div className="portTitle">
                    <h1>MY WORKS</h1>
                </div>

                {/*PROJECT1*/}
                <div className="projectContainer">
                    <div className={`project1 ${active ? "active" : ""}`}>
                        <div className="image1">
                            <img src={proj1} alt="Sojourn"/>
                        </div>
                        <div className="titleAndDescription">
                            <h2 className="project-title" onClick={() => setActive(!active)}>Sojourn UI</h2>
                            <p>Sojourn is a travel app that helps tourists and commuters navigate places</p>

                        </div>

                        <div className="projButton">
                            {/*Button trigger modal*/}
                            <button type="button" className="btn btn-primary" data-toggle="modal" data-target="#exampleModalLong">
                            More Details
                            </button>

                            {/*Modal*/}
                            <div className="modal fade" id="exampleModalLong" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true">
                            <div className="modal-dialog" role="document">
                                <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="exampleModalLongTitle">Sojourn UI</h5>
                                    <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    <div className="proj1Photo">
                                        <img src={proj1} alt="Sojourn"/>
                                    </div>
                                    <div className="pro1Title">
                                        <h1>SOJOURN UI</h1>
                                        <p>Sojourn is a travel guide app designed to help tourists and travelers alike plan and manage their journeys and provides helpful information to make traveling easier. It features itinerary planning, budget tracking, booking, local transportation guides, and provides recommendations ensuring each trip is seamless and enjoyable.</p>
                                        <h2>CASE STUDY</h2>
                                    </div>
                                    <div className="caseStudy">
                                        <img src={caseStudy} alt="Case Study"/>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>

                    </div>

                    {/*PROJECT2*/}
                    <div className={`project1 ${active ? "active" : ""}`}>
                        <div className="image1">
                            <img src={proj2} alt="Character Design"/>
                        </div>
                        <div className="titleAndDescription">
                            <h2 className="project-title" onClick={() => setActive(!active)}>Character Design</h2>
                            <p>A character design for my online persona</p>
                        </div>
                        <div className="projButton">
                            {/*Button trigger modal*/}
                            <button type="button" className="btn btn-primary" data-toggle="modal" data-target="#exampleModalLong2">
                            More Details
                            </button>

                            {/*Modal*/}
                            <div className="modal fade" id="exampleModalLong2" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true">
                            <div className="modal-dialog" role="document">
                                <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="exampleModalLongTitle">CHARACTER DESIGN</h5>
                                    <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    <div className="pro1Title">
                                        <h1>CHARACTER DESIGN</h1>
                                        <h2>(Work in Progress)</h2>
                                        <p>I created this character to represent my online persona. There have been several revisions and I have yet to finalize the design.</p>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>1ST DESIGN (AUG 2023)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design1} alt="1st design"/>
                                        </div>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>2ND DESIGN (MAY 2024)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design2} alt="2nd design"/>
                                            <img src={design3} alt="2nd design illustration"/>
                                        </div>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>3RD DESIGN (JULY 2024)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design4} alt="3rd design"/>
                                        </div>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>4TH DESIGN (JANUARY 2025)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design5} alt="4th design"/>
                                        </div>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>5TH DESIGN (JULY 2025)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design6} alt="6th design"/>
                                        </div>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>6TH DESIGN (JULY 2025)</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={design7} alt="6th design"/>
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                    
                    {/*PROJECT 3*/}
                    <div className={`project1 ${active ? "active" : ""}`}>
                        <div className="image1">
                            <img src={proj3} alt="Axy Art"/>
                        </div>
                        <div className="titleAndDescription">
                            <h2 className="project-title" onClick={() => setActive(!active)}>Tala Illustration</h2>
                            <p>An illustration of a friend's character in my art style</p>
                        </div>

                        <div className="projButton">
                            {/*Button trigger modal*/}
                            <button type="button" className="btn btn-primary" data-toggle="modal" data-target="#exampleModalLong3">
                            More Details
                            </button>

                            {/*Modal*/}
                            <div className="modal fade" id="exampleModalLong3" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true">
                            <div className="modal-dialog" role="document">
                                <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="exampleModalLongTitle">TALA ILLUSTRATION</h5>
                                    <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    <div className="proj1Photo2">
                                        <img src={tala} alt="Tala Illustration"/>
                                    </div>
                                    <div className="pro1Title">
                                        <h1>TALA ILLUSTRATION</h1>
                                        <p>Illustration of a friend's character design featuring their favorite animal-a seal, and their favorite League of Legends Heartsteel character-Kayn.</p>
                                    </div>
                                    <div className="designContainer">
                                        <div className="designHeader">
                                            <h2>Reference Sheet</h2>
                                        </div>
                                        <div className="proj1Photo">
                                            <img src={talaRef} alt="Tala Reference Design"/>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </section>
      
        {/*CONTACT SECTION*/}
        <section id="contactSection">

            <div className="contactContainer">
                <div className="forms">
                    <div className="formsTitle">
                        <h1>CONTACT ME</h1>
                    </div>
                    <div className="formsSubtext">
                        <h2>Want to reach out? Send a message!</h2>
                    </div>
                    <div className="formSection">
                        <form id="contactForm" onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}>
                            <div className="form-group">
                                <label for="exampleInputEmail1">Name</label>
                                <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter name" required/>
                            </div>
                            <div className="form-group">
                                <label for="exampleInputEmail">Email Address</label>
                                <input type="email" className="form-control" id="exampleInputPassword1" placeholder="Enter email address" required/>
                            </div>
                            <div className="form-group">
                                <label for="exampleInputMessage">Message</label>
                                <textarea className="form-control" id="exampleInputMessage" rows="5" placeholder="Enter message"></textarea>
                            </div>
                            <div className="buttonForm">
                                    <button type="submit" className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                        
                    </div>

                </div>

                <div className="contactInfo">
                    <div className="contactSec1">
                        <div className="logo">
                            <img src={facebook} alt="Facebook Logo"/>
                        </div>
                        <div className="contactInfoDetails">
                            <p>Mariah Andrea Suyo</p>
                        </div>
                        
                    </div>

                    <div className="contactSec1">
                        <div className="logo">
                            <img src={mail} alt="Facebook Logo"/>
                        </div>
                        <div className="contactInfoDetails">
                            <p>mariah_andrea_suyo@dlsl.edu.ph</p>
                        </div>
                        
                    </div>

                </div>

            </div>
        

        </section>

    </div>
  );
}

export default App;
