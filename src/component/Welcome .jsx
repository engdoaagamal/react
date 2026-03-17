import { useState } from "react"

function Welcome (props){
    const [name, changename]=useState('');
    const [ formdata, setformdata]=useState({uname:'',pwd:''});
     
const  func=(e)=>{
    e.preventDefault();
    if(formdata.uname===''||formdata.pwd==='')
        alert("please enter correct data ")
        console.log(formdata.uname +"   "+formdata.pwd)
} 
   const handlechange=(e)=>{
    setformdata({...formdata,[e.target.name]:e.target.value})
   }
    return <>
    <h1> welcome from function  : {props.name} </h1>
     <h1> welcome from function : {props.age} </h1>
     <input type="text" placeholder="enter name"  onChange={(e)=>changename(e.target.value)}></input>
     <h1>{name}</h1>
     <form onSubmit={func}>
        <label htmlFor="username" placeholder="username">
        username:
     </label>
     <input type="text" id="username" value={formdata.uname} name="uname"  onChange={handlechange}></input>
       <label htmlFor="userpassword" placeholder="userpassword" >
        password:
     </label>
     <input type="password" id="userpassword" name="pwd" value={formdata.pwd} onChange={handlechange}></input>
     <button  type="submit" className="btn btn-info">submit</button>
   
     </form>
      </> 
    
}
export default Welcome