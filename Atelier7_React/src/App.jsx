import { Routes, Route } from 'react-router';
import { CartProvider } from 'use-shopping-cart';
import ListArticles from './components/ListArticles';
import AddArticle from './components/AddArticle';
import EditArticle from './components/EditArticle';
import ListCards from './components/clientSide/ListCards';
import Cart from './components/clientSide/Cart';
import PdfCart from './components/clientSide/PdfCart';
import Menu from './Menu';

function App() {
  return (
    <CartProvider mode="payment" cartMode="client-only" stripe="" currency="USD">
      <Menu />
      <Routes>
        <Route path="/" element={<ListCards />} />
        <Route path="/articles" element={<ListArticles />} />
        <Route path="/addArticle" element={<AddArticle />} />
        <Route path="/editArticle/:id" element={<EditArticle />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pdfCart" element={<PdfCart />} />
        <Route path="*" element={<h2 className="container my-3">Page introuvable</h2>} />
      </Routes>
    </CartProvider>
  );
}

export default App;
