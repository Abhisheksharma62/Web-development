// import Product from "../components/Product";

// const Home = () => {

//    function selectproduct(productName) {
//      console.log(productName);
//    }




//     return (
//         <> 
//          <div>Home</div>
//           <Product selectproduct = {selectproduct} pdtName="Laptop" />
//            <Product selectproduct = {selectproduct} pdtName="Mobile" />
//         </>
//     );
// };

// export default Home;

import Product from "../components/Product";

const Home = () => {

    function selectProduct(productName) {
        console.log(productName);
    }

    return (
        <>
            <h1>Home Page</h1>

            <Product selectProduct={selectProduct} pdtName="Laptop" />
            <Product selectProduct={selectProduct} pdtName="Mobile" />
        </>
    );
};

export default Home;
