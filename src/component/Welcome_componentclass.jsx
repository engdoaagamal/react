import React from "react"

class Welcome_class extends React.Component {
    render ()
    {console.log(this); 
     return   <>
      
        
   <h1> welcome from class :{this.state} </h1>
   <h1> welcome from class :{this.props.name} </h1>
    <h1> welcome  from class :{this.props.age}  </h1>
    </>
         
    }
   

    
}
export default Welcome_class