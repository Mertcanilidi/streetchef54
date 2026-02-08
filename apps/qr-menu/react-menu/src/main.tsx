import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { CartProvider } from './context/CartContext.tsx'
import { SettingsProvider } from './context/SettingsContext.tsx'
import { MenuProvider } from './context/MenuContext.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SettingsProvider>
      <MenuProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </MenuProvider>
    </SettingsProvider>
  </React.StrictMode>,
)
