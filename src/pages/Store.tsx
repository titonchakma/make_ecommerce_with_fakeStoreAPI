import Item from "../components/Item"
import { useProductContext } from "../context/ProductContext"
const Store = () => {
  const {products}=useProductContext();
  return (
    <>
    <div className="bg-[#F5F5DC] ">
        <div className=" pt-10 pb-10 mx-auto w-[80%] grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-7 ">
            {products.map((podc)=>(<Item key={podc.id} {...podc}/>))}
        </div>
    </div>
    </>
  )
}

export default Store