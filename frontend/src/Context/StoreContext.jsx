import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

  const [cartItems, setCartItems] = useState({});
  const [food_list, setFoodList] = useState([]);
  const [token, setToken] = useState("");

  const url = "http://localhost:4000";

  // ------------------------------
  // LOAD TOKEN FROM LOCALSTORAGE
  // ------------------------------
  useEffect(() => {
    const saved = localStorage.getItem("token");
    if (saved) setToken(saved);
  }, []);

  // ------------------------------
  // ADD TO CART   (FIXED)
  // ------------------------------
  const addToCart = async (itemId) => {

    // Update UI cart
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] ? prev[itemId] + 1 : 1
    }));

    // Send to backend ALWAYS
    if (token) {
      await axios.post(
        `${url}/api/cart/add`,
        { itemId },
        { headers: { token } }
      );
    }
  };

  // ------------------------------
  // REMOVE FROM CART
  // ------------------------------
  const removeFromCart = async (itemId) => {

    setCartItems((prev) => {
      const updated = { ...prev };

      if (updated[itemId] === 1) {
        delete updated[itemId];
      } else {
        updated[itemId] -= 1;
      }
      return updated;
    });

    // Send to backend
    if (token) {
      await axios.post(
        `${url}/api/cart/remove`,
        { itemId },
        { headers: { token } }
      );
    }
  };

  // ------------------------------
  // GET CART TOTAL
  // ------------------------------
const getTotalCartAmount = () => {
  let totalAmount = 0;

  for (const item in cartItems) {
    const itemInfo = food_list.find((product) => product._id === item);

    // Prevent crash
    if (!itemInfo) continue;

    totalAmount += itemInfo.price * cartItems[item];
  }

  return totalAmount;
};


  // ------------------------------
  // FETCH FOOD LIST
  // ------------------------------
  const fetchFoodList = async () => {
    const response = await axios.get(`${url}/api/food/list`);
    setFoodList(response.data.data);
  };

  // ------------------------------
  // LOAD CART FROM DB ON STARTUP
  // ------------------------------
  const loadCartFromDB = async () => {
    if (!token) return;

    const response = await axios.post(
      `${url}/api/cart/get`,
      {},
      { headers: { token } }
    );

    if (response.data.success) {
      setCartItems(response.data.cartData);
    }
  };

  // Run on first load
  useEffect(() => {
    fetchFoodList();
    if (token) loadCartFromDB();
  }, [token]);

  const contextValue = {
    food_list,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
