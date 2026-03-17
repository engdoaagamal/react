import { useState } from "react";
import { Child } from "./child";
import { Navbar } from "react-bootstrap";
export function Home(){
    let [count ,setcountfunc]=useState(0);
    function changecount(){
        setcountfunc(count+1)
    }
    return <>
    <Navbar/>
        <button onClick={changecount}>count :{count}</button>
        {/* <Child counter={count} /> */}
          <Child data={count} />
    </>

}