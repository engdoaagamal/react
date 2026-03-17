import logo from './logo.svg';
import './App.css';
import Welcome from './component/Welcome ';
import Welcome_class from './component/Welcome_componentclass';
import { Home } from './component/home';
import { createBrowserRouter , RouterProvider } from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { Notfound } from './component/notfound';
import { Navbar } from './component/Navbar';
import { Layout } from './component/Layout';
import { Products } from './component/Products';
function Header(name){
  let title="welcom to my app"
 // let name="Doaa"
  function greating(prose){
    return <h2>welcome {prose.name}</h2>
  }
  return <h1>{  greating(name)}</h1>
}
const router =createBrowserRouter([
  {element:[<Layout/>],
    children:[{index:true, element:<Home/>},
  {path:"*", element:<Notfound/>},
  {path:"/Home", element:<Home/>},
  {path:"/welcome", element:<Welcome name="dodo" age="10"/>},
  {path:"/nav", element:<Navbar/>},
{path:"/Product", element:<Products/>}]}
  
])
function App() {
  return <> 
    <RouterProvider router={router} />
   {/* <Welcome name="dodo" age="10"/>
   <Header name="doaa"/>
  <Welcome_class  name="ayhaga" age="20"/>
  <Home/> */}
  </>
  
  //return ( 
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
 // );
}

export default App;
