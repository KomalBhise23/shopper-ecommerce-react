import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ShopContextProvider from "./Context/ShopContextProvider.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 2500,
          style: {
            borderRadius: "12px",
            background: "#fff",
            color: "#1e293b",
          },
        }}
      />
    <ShopContextProvider>
    <App />
    </ShopContextProvider>

  </StrictMode>,
)
