import { Product } from "./Product";
export function Products() {
    let _products = [
        { name: "asd", category: "category 1", price: 100, state: true },
        { name: "asd", category: "category one", price: 100, state: true },
        { name: "asd", category: "category 3", price: 100, state: false },
        { name: "asd", category: "category one", price: 100, state: true },
        { name: "asd", category: "category 5", price: 100, state: false }
    ];
    let deletproduct=()=>{alert("delete product ")}
    let updateproduct=()=>{alert("update product ")}
    return <>
        <div className="container-fluid   ">

            <div className="row ">

                {_products.map((item,index) => {
  return <Product key={index} productinfo={item} dproduct={deletproduct} upproduct={updateproduct}/>
})}
            </div>
        </div>
    </>
}