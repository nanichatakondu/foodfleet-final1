import React, { createContext, useContext, useState } from "react";
import { menuItems } from "../data/sampleData";

const MenuContext = createContext();

export const MenuProvider = ({ children }) => {

  const [items, setItems] = useState(menuItems);

  const addItem = (item) => {
    setItems(prev => [...prev, { ...item, id: Date.now().toString() }]);
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const toggleAvailability = (id) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, available: !item.available }
          : item
      )
    );
  };

  return (
    <MenuContext.Provider value={{ items, addItem, deleteItem, toggleAvailability }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => useContext(MenuContext);