import React,{useState} from 'react'

function About(props) {




// const [myStyle,setMyStyle]=useState(
// {
//     color:'black',
//     backgroundColor: 'white'
   
//   })

let myStyle = {
  color:props.mode === 'dark'?'white':'#042743',
   backgroundColor:props.mode === 'dark'?'rgb(36 74 104)':'white',

   borderColor:props.mode === 'dark'?'white':'#042743',
  
}
// const [btntext,setBtnText]=useState("Enable dark mode")


//  const toggleStyle = ()=>{
//   if(myStyle.color === 'black'){

//   setMyStyle({
//     color:'white',
//     backgroundColor: 'black',
//      border:'1px solid white'
//   })
//   setBtnText("Enable Light mode")

// }
// else{setMyStyle({
//     color:'black',
//     backgroundColor: 'white'
//   })
//   setBtnText("Enable Dark mode")

// }
// }

  return (
   
    <div className='container' style={{color:props.mode === 'dark'?'white':'#042743'}}>
       <h1 className='my-3'>About Us</h1>
          <div className="accordion" id="accordionExample"  style={myStyle}>
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingOne">
          <button className="accordion-button"  style={myStyle} type="button"data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
            <strong>Analyze your text</strong>
          </button>
        </h2>

        <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
          <div className="accordion-body"  style={myStyle} >
            TextUtils helps you analyze your text quickly and efficiently.
                  You can convert text to uppercase or lowercase, remove extra spaces, copy text to the clipboard, and get a quick word/character count. 
                  It is designed to make text manipulation easy for everyone.

          </div>
        </div>
      </div>

      <div className="accordion-item">
        <h2 className="accordion-header" id="headingTwo">
          <button className="accordion-button collapsed"  style={myStyle}  type="button" data-bs-toggle="collapse"  data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
           <strong>Free to Use</strong> 
          </button>
        </h2>


        <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          <div className="accordion-body"  style={myStyle} >
          TextUtils is a free tool.
                You don’t need to pay or sign up to use it. 
                Simply open the website, paste or type your text, and start analyzing right away without any restrictions.

          </div>
        </div>
      </div>


      <div className="accordion-item">
        <h2 className="accordion-header" id="headingThree">
          <button className="accordion-button collapsed"  style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
            <strong>Browser Compatible</strong>
          </button>
        </h2>


        <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          <div className="accordion-body"  style={myStyle} >
            TextUtils works in any modern web browser. 
                    It is compatible with Chrome, Firefox, Edge, Safari, and Opera. 
                    Whether you are on a desktop, laptop, or mobile device, you can use TextUtils without installing anything.

          
          </div>
        </div>
      </div>
      </div>
       </div> 
    
  )
}

export default About
