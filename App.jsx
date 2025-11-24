import { useState } from 'react'

import './App.css'

const SVGIcon0001 = () => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="20" 
      height="20" 
      viewBox="0 0 1024 1024" 
      className="icon" 
      version="1.1"><path d="M903.232 256l56.768 50.432L512 768 64 306.432 120.768 256 512 659.072z" className="svgicon0001xyz" fill="#000000ff" /></svg>
  )
}

const SVGIcon0002 = () => {
  return (
    <svg 
    fill="#000000"
    width="25" 
    height="25" 
    viewBox="0 0 32 32" 
    version="1.1" 
    xmlns="http://www.w3.org/2000/svg">
    <path d="M16 0c-8.836 0-16 7.163-16 16s7.163 16 16 16c8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 30.032c-7.72 0-14-6.312-14-14.032s6.28-14 14-14 14 6.28 14 14-6.28 14.032-14 14.032zM23 15h-6v-6c0-0.552-0.448-1-1-1s-1 0.448-1 1v6h-6c-0.552 0-1 0.448-1 1s0.448 1 1 1h6v6c0 0.552 0.448 1 1 1s1-0.448 1-1v-6h6c0.552 0 1-0.448 1-1s-0.448-1-1-1z" className="svgicon0002xyz"/>
    </svg>
  )
}

const AccordContainer = () => {
  const [edit, setEdit] = useState(false);
  const paths = ['Patient', 'Services', 'Codes', 'Billing']

  return (
    <div className="lhs-accord">
      {
        edit 
        ?
        <AccordEditForm />
        : 
        paths.map( (p, i) => <AccordItem title={p} key={i} clickhandler={() => setEdit(true)}/>)
      }
     
    </div>
  )
}

const AccordEditForm = () => {

  return (
    <>
      <h3>Add Information</h3>
      <form className='accordform'>
        <div className="form-row">
          <div className="form-item">
            
            <input type="text" name="" id="" />
            <label htmlFor="">First Name</label>
          </div>
           <div className="form-item">
            
            <input type="text" name="" id="" />
            <label htmlFor="">First Name</label>
          </div>
           <div className="form-item">
            
            <input type="text" name="" id="" />
            <label htmlFor="">First Name</label>
          </div>
        </div>
        <div className="form-row">
           <div className="form-item">
            <label htmlFor="">First Name</label>
            <input type="text" name="" id="" />
          </div>
           <div className="form-item">
            <label htmlFor="">First Name</label>
            <input type="text" name="" id="" />
          </div>
           <div className="form-item">
            <label htmlFor="">First Name</label>
            <input type="text" name="" id="" />
          </div>
        </div>
        <div className="form-footer">
          <button>Cancel</button>
          <button>Save</button>
        </div>
      </form>

    </>
    
  )
}

const AccordItemEmpty = () => {
  return (
    <div className="openempty">
          <p>No Information added yet</p>
          <div className='flexed openemptybtn'>
            <span>+</span>
            Add Information
          </div>
    </div>
  )
}

const AccordItem = ({title, key, clickhandler}) => {
  const [open, setopen] = useState(false);
  return (
    <div className="accord-container" key={key}>
      <div className="accord-item" onClick={() => setopen(!open)}>
        <div className="accord-title">
            <div className="accord-title-svg">
                <SVGIcon0001 />
            </div>
            <div className="accord-title-text">{title}</div>
        </div>
        <div className="accord-actions" onClick={clickhandler}>
          <SVGIcon0002/>
        </div>
      </div>
      <div className={`accord-block ${open ? 'yesopen' : undefined}`}>
        
        <ul>
          <li>dawg</li>
          <li>bawg</li>
          <li>mawg</li>
          <li>hawg</li>
          <li>wag</li>
        </ul>
      </div>
    </div>
  )
}


function App() {

  return (
    <>
      <div className="app">
        <header className="app-header">header goes here</header>
        <main className="app-main">
          <div className="main-lhs">
            <AccordContainer />
          </div>
          <div className="main-rhs">
            <rhs className="rhs-builder">
              builder
            </rhs>
          </div>
        </main>
        <footer className="app-footer">footer goes here</footer>
      </div>
    </>
  )
}

export default App
