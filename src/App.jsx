import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import FilterSection from './components/FilterSection';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import products from './data/products';

const App = () => {
  const [showOutOfStock, setShowOutOfStock] = useState(true);

  const filteredProducts = showOutOfStock
    ? products
    : products.filter((p) => p.inStock);

  return (
    <Router>
      <div className="min-h-screen bg-white text-black flex flex-col">
        <Header />
        <HeroSection />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <main className="max-w-6xl mx-auto px-4 py-8">
                  <section className="mt-12" id="products">
                    <h2 className="text-3xl font-semibold mb-4">
                      Most Popular Products
                    </h2>
                    <FilterSection
                      showOutOfStock={showOutOfStock}
                      setShowOutOfStock={setShowOutOfStock}
                    />
                    <ProductList products={filteredProducts} />
                  </section>
                </main>
              }
            />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
