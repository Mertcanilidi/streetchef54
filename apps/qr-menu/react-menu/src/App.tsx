import './styles/layout.css'
import './styles/hero.css'
import './styles/menu.css'
import Header from './layout/Header'

import MenuGrid from './components/MenuGrid'
import Footer from './layout/Footer'
import FloatingCart from './components/FloatingCart'
import { useCart } from './context/CartContext'

function App() {
  const { notification } = useCart();

  return (
    <div className="app-container">
      <Header />
      <main className="page-content">

        <MenuGrid />
      </main>
      <Footer />
      <FloatingCart />
      {notification && (
        <div className="toast-notification">
          {notification}
        </div>
      )}
    </div>
  )
}

export default App
