export function Product(porps) {

let {productinfo ,dproduct ,upproduct , key  }=porps;

    return <>
        <div className="col-4 p-5 m-3 bg-info">
            <h1>index {key}</h1>
              <h1>{productinfo.name}</h1>
            <h2>{productinfo.category}{console.log("product component")}</h2>
            <h2>{productinfo.price}</h2>
            <button className="btn btn-danger p-1 m-1" onClick={dproduct}> delete</button>
            <button className="btn btn-success p-1 m-1" onClick={upproduct}> update</button>
            {(productinfo.state) ? <h2 className="bg-success p-1 text-center">status</h2> : <h2 className="bg-danger p-1 text-center">nostatus</h2>}

        </div>
    </>
}