import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const fetchCart = async () => {
        try {
          const { data } = await api.get('/cart');
          setCartItems(data.cartItems || []);
        } catch (error) {
          console.error('Error fetching cart', error);
        }
      };
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, [user]);

  const addToCart = async (product, qty) => {
    const existItem = cartItems.find((x) => x.product === product._id);
    let newCartItems;

    if (existItem) {
      newCartItems = cartItems.map((x) =>
        x.product === existItem.product ? { ...product, product: product._id, qty } : x
      );
    } else {
      newCartItems = [...cartItems, { ...product, product: product._id, qty }];
    }

    setCartItems(newCartItems);

    if (user) {
      try {
        await api.post('/cart', { cartItems: newCartItems });
      } catch (error) {
        console.error('Error syncing cart', error);
      }
    }
  };

  const removeFromCart = async (id) => {
    const newCartItems = cartItems.filter((x) => x.product !== id);
    setCartItems(newCartItems);

    if (user) {
      try {
        await api.post('/cart', { cartItems: newCartItems });
      } catch (error) {
        console.error('Error syncing cart', error);
      }
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
