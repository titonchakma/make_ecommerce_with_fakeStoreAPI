import  { createContext,useContext, useState, useEffect } from 'react';
interface productItemProps {
    id:number 
    title: string 
    price:number 
    description:string 
    category:string 
    image:string 
    rating:ratingType

}
interface ratingType{
    rate:number 
    count:number
  
  }

interface CartItem {
    id: number;
    quantity: number;
}

interface productContextType {
    type:string
    SetTypefnc: (selectedType: string) => void
    products: productItemProps[]
    increaseQuantity: (id:number) => CartItem[]
    decreaseQuantity: (id:number) => CartItem[]
    quantityRemover: (id:number) => CartItem[]
    cartItems: CartItem[]


  }

const ProductContext = createContext<productContextType | null>(null);
export const useProductContext = () => {
    const context = useContext(ProductContext);
    return context;
};

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
    const [products, setProducts] = useState<productItemProps[]>([]);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const[type, setType] =useState<string>("");

    const SetTypefnc = (selectedType: string) => {
      setType(selectedType);
    };

    const fetchProducts = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('There may have errors', error);
        }
    };
    
    useEffect(() => {
         fetchProducts(); 
     }, [products, setProducts]);

    function increaseQuantity(id: number): CartItem[]{
        // console.log("quantityIncreaseKarDo:", id);
        const updatedCart = [...cartItems];

        for (let i = 0; i < updatedCart.length; i++) {
          if (updatedCart[i].id === id) {
            updatedCart[i].quantity += 1;
            setCartItems(updatedCart);
            return updatedCart;
          }
        }        
      if(updatedCart.find(item => item.id === id)==null){
      
        updatedCart.push({ id, quantity: 1 });
        setCartItems(updatedCart);
        return updatedCart;
      }
      return updatedCart;
    } 


    function decreaseQuantity(id:number):CartItem[]{

        const updatedCart = [...cartItems];

        for (let i = 0; i < updatedCart.length; i++) {
          if (updatedCart[i].id === id) {
            if (updatedCart[i].quantity > 1) {
              updatedCart[i].quantity -= 1;
              setCartItems(updatedCart);
             
            } else {
              const newCart = updatedCart.filter(item => item.id !== id);
              setCartItems(newCart);
              
            }
          }
        }
        console.log("updatedCart",updatedCart)
        return updatedCart;
        
    }

    function quantityRemover(id:number):CartItem[]{
        const updatedCart = [...cartItems]; 
        const newCart = updatedCart.filter(item => item.id !== id);
        setCartItems(newCart);  
        return newCart;
    }
    

    return (
        <ProductContext.Provider value={{
        products,
        increaseQuantity,
        decreaseQuantity,
        quantityRemover,
        cartItems,
        type,
        SetTypefnc,
        }}>
            {children}
        </ProductContext.Provider>
    );
};

