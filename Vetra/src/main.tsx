import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ShoppingListsProvider } from './services/ShoppingListsContext.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ShoppingListsProvider>
      <App />
    </ShoppingListsProvider>
  </BrowserRouter>,
)
