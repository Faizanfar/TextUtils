import React, {useState}from 'react'

function TextForm(props) {
  const [text,setText]= useState("")

  const handleUpClick=()=>{
    console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to UpperCase!",'success')
  }

  const handleOnChange=(event)=>{
    console.log("onChange")
    setText(event.target.value)
  }
  const handleLoClick=()=>{
    let newText = text.toLowerCase()
    setText(newText)
     props.showAlert("Converted to LowerCase!",'success')
  }
  const handlerClick=()=>{
    let newText = ('')
    setText(newText)
     props.showAlert("Clear!",'success')
  }
  const handleroClick=()=>{
    let newText = text.split(' ').reverse().join(" ")
    setText(newText);
     props.showAlert("Converted to ReverseCase!",'success')

  }

  // // text = "new twxt" wrong way
  // setText("new text") correct wsay

  return (
    <>
    <div className='container'style={{color:props.mode==='dark'?'white':'black'}}>

  <h2 className='mb-2'>{props.heading}</h2>
<div className="mb-3">

  <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='dark'?'#13466e':'white',color:props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
</div>
  <button disabled ={text.length===0}className="btn btn-primary mx-2 my-1"onClick={handleUpClick}>Convert to Uppercase </button>

  <button disabled ={text.length===0}className="btn btn-primary mx-2 my-1"onClick={handleLoClick}>Convert to LowerCase </button>

  <button disabled ={text.length===0} className="btn btn-primary mx-2 my-1"onClick={handlerClick}>Clear </button>

  <button disabled ={text.length===0} className="btn btn-primary mx-2 my-1 "onClick={handleroClick}>Reverse </button>

    </div>
   <div className="container my-3" style={{color:props.mode==='dark'?'white':'black'}}>
   <h2>Your text Summary</h2>
   <p>{text.split(/\s+/).filter((element)=>{return element.length!==0 }).length} words,{text.length} characters</p>
   <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0 }).length} Minutes read</p>
   <h2>Preview</h2>
   <p>{text.length>0?text:"Nothing to preview! "}</p>
   </div>
    </>
  )
}

export default TextForm
