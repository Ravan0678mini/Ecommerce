import "./App.css";
import { Routes, Route, Outlet } from "react-router-dom";
import NaviBar from "./Pages/NavigationBar/NaviBar";
import Footer from "./Pages/Home/Footer";
import NavMenu from "./Pages/Home/NavMenu";
import Carousel from "./Pages/Home/Carousel";
import Electronics from "./Pages/Home/Electronics";
import Mobiles from "./Pages/Home/Mobiles";
import ItemCart from "./Pages/NavigationBar/ItemCart";
import { CartProvider } from "./Pages/NavigationBar/CartContext";
import CartPage from "./Pages/NavigationBar/CartPage";
import SecureCheckout from "./Pages/NavigationBar/SecureCheckout";

// Main app structure
function BaseLayout() {
  return (
    <div className="layout">
      <NaviBar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
function HomeLayout() {
  return (
    <>
      <NavMenu />
      <Outlet />
    </>
  );
}
function App() {
  return (
    <CartProvider>
      <Routes>
        {/* Wrap all with NaviBar + Footer */}
        <Route path="/" element={<BaseLayout />}>
          {/* Home page */}
          <Route element={<HomeLayout />}>
            <Route
              index
              element={
                <>
                  <Carousel />
                </>
              }
            />
            {/* categories */}
            <Route path="electronics" element={<Electronics />} />
            <Route path="mobile-tablets" element={<Mobiles />} />
            {/* <Route path="beauty" element={<Beauty />} /> */}
            {/* <Route path="tv-appliances" element={<TvAppliances />} /> */}
            {/* <Route path="home-kitchen" element={<HomeKitchen />} /> */}
            {/* <Route path="fashion" element={<Fashion />} /> */}
            {/* <Route path="grocery" element={<Grocery />} /> */}
          </Route>

          {/* Non-home pages */}
          <Route path="product/:id" element={<ItemCart />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="secure-checkout" element={<SecureCheckout />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;
