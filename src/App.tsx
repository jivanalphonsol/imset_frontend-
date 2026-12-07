import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/NotFound';
import Leads from './pages/Leads';
import { AddCatalogue, ViewCatalogues } from './pages/Catalogues';
import CatalogueDownloads from './pages/CatalogueDownloads';
import { About, Services, Industries, Clients, Contact, RequestQuote, Login } from './pages/Company';
import { ResourcesIndex, Gallery, Catalogues, Faqs, Blog, BlogPost, Legal } from './pages/Resources';

// Site-wide: a text field cannot start with a space (blocks typing and pasting a leading space).
const NO_LEADING_SPACE_TYPES = ['text', 'email', 'tel', 'search', 'url', 'number', ''];
function isTextField(t: EventTarget | null): t is HTMLInputElement | HTMLTextAreaElement {
  return (t instanceof HTMLInputElement && NO_LEADING_SPACE_TYPES.includes(t.type)) || t instanceof HTMLTextAreaElement;
}

function useNoLeadingSpace() {
  useEffect(() => {
    const isPassword = (t: EventTarget | null): t is HTMLInputElement => t instanceof HTMLInputElement && t.type === 'password';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== ' ') return;
      if (isPassword(e.target) || (isTextField(e.target) && (e.target.selectionStart ?? 0) === 0)) e.preventDefault();
    };
    const onBeforeInput = (e: InputEvent) => {
      const t = e.target;
      if (isPassword(t) && e.data && /\s/.test(e.data)) {
        e.preventDefault();
        const clean = e.data.replace(/\s+/g, '');
        if (clean) document.execCommand('insertText', false, clean);
        return;
      }
      if (!isTextField(t) || e.inputType !== 'insertFromPaste' || !e.data) return;
      if ((t.selectionStart ?? 0) === 0 && /^\s/.test(e.data)) {
        e.preventDefault();
        document.execCommand('insertText', false, e.data.replace(/^\s+/, ''));
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('beforeinput', onBeforeInput as EventListener, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('beforeinput', onBeforeInput as EventListener, true);
    };
  }, []);
}

export default function App() {
  useNoLeadingSpace();
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="services" element={<Services />} />
          <Route path="industries" element={<Industries />} />
          <Route path="clients" element={<Clients />} />
          <Route path="resources" element={<ResourcesIndex />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="catalogues" element={<Catalogues />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="leads" element={<Leads />} />
          <Route path="add-catalogue" element={<AddCatalogue />} />
          <Route path="view-catalogues" element={<ViewCatalogues />} />
          <Route path="catalogue-downloads" element={<CatalogueDownloads />} />
          <Route path="request-quote" element={<RequestQuote />} />
          <Route path="privacy-policy" element={<Legal kind="privacy" />} />
          <Route path="terms-and-conditions" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
