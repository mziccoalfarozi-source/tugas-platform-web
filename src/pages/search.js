import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Search() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Custom Product Bantal HSR
    const hsrPillow = {
      id: 999,
      title: "Honkai: Star Rail Official Chibi Pillow",
      price: 25.99,
      category: "merchandise",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdemWee1ydaYhMrkwwetmvF6FcNDm_vymBeQ&s"
    };

    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((apiData) => {
        setProducts([hsrPillow, ...apiData]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        // Kalau API ngambek, minimal bantal HSR tetep muncul
        setProducts([hsrPillow]);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-200 py-10">
      <main className="max-w-3xl mx-auto px-6">
        
        <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali ke Beranda
        </Link>

        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Pencarian Pintar</h1>
          <p className="text-slate-500">Temukan produk favoritmu dengan cepat dan mudah.</p>
        </header>

        <div className="bg-white border border-slate-200 rounded-2xl p-2 mb-8 flex items-center shadow-sm focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all">
          <svg className="w-5 h-5 text-slate-400 ml-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input 
            type="text" 
            placeholder="Ketik nama produk untuk mencari..." 
            className="w-full py-2 px-2 text-slate-700 bg-transparent border-none outline-none focus:ring-0"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-900 mb-4"></div>
            <p className="text-slate-500 font-medium animate-pulse">Memuat katalog produk...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-5 hover:shadow-md transition-shadow relative overflow-hidden">
                  {product.id === 999 && (
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                  )}
                  <div className="h-16 w-16 flex-shrink-0 bg-white rounded-lg p-1 flex items-center justify-center">
                    <img src={product.image} alt={product.title} className="max-h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-slate-800 font-semibold line-clamp-1">
                      {product.title}
                      {product.id === 999 && <span className="ml-2 bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full">NEW</span>}
                    </h3>
                    <p className="text-sm text-slate-500 capitalize">{product.category}</p>
                  </div>
                  <div className="text-right pl-4 border-l border-slate-100">
                    <span className="text-lg font-bold text-slate-900">${product.price}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl border-dashed">
                <p className="text-slate-500 font-medium">Hmm, produk "{searchTerm}" tidak ditemukan.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}