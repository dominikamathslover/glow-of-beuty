import "./App.css";
import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import Shop from "./components/pages/Shop";
import Cart from "./components/pages/Cart";
import Home from "./components/pages/Home";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<Home />} path="/" />
          <Route element={<Shop />} path="/shop" />
          <Route element={<Cart />} path="/cart" />
        </Route>
      </Routes>
    </>
  );
}

export default App;
