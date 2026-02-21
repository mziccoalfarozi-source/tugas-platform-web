import Link from 'next/link';

export async function getServerSideProps() {
  let apiProducts = [];

  // Pake jaring pengaman (try-catch) biar Vercel ga meledak error 500
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    if (!res.ok) throw new Error('API Vercel diblokir');
    apiProducts = await res.json();
  } catch (error) {
    console.log('Gagal ambil data dari API, pakai data fallback');
  }

  // Inject Custom Product (Bantal HSR asli)
  const hsrPillow = {
    id: 999,
    title: "Honkai: Star Rail Official Chibi Pillow",
    price: 25.99,
    category: "merchandise",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdemWee1ydaYhMrkwwetmvF6FcNDm_vymBeQ&s"
  };

  const products = [hsrPillow, ...apiProducts];

  return {
    props: { products },
  };
}

export default function Products({ products }) {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-200 py-10">
      <main className="max-w-5xl mx-auto px-6">
        
        <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali ke Beranda
        </Link>
        
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Semua Produk</h1>
          <p className="text-slate-500">Jelajahi koleksi lengkap dari katalog premium kami.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
              <div className="h-40 w-full mb-4 flex items-center justify-center overflow-hidden rounded-xl bg-white p-2 relative">
                {product.id === 999 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10">NEW MERCH</span>
                )}
                <img src={product.image} alt={product.title} className="max-h-full object-contain mix-blend-multiply" />
              </div>
              <h2 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2">{product.title}</h2>
              <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                <span className="text-lg font-bold text-slate-900">${product.price}</span>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md capitalize line-clamp-1">{product.category}</span>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}