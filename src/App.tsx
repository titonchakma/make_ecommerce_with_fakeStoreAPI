import { Route, createBrowserRouter, RouterProvider, createRoutesFromElements } from "react-router-dom";
import LayOut from "./layout/LayOut";
import HomePage from "./pages/HomePage";
import Store from "./pages/Store";
import { ProductProvider } from "./context/ProductContext";
import ItemInfo, { ProductLoader } from "./pages/ItemInfo";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<LayOut />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/stores" element={<Store />} />
        <Route path="/stores/:id" element={<ItemInfo />} loader={ProductLoader} />
      </Route>
    )
  );

  return (
    <ProductProvider>
      <RouterProvider router={router} />
    </ProductProvider>
  );
}

export default App;
