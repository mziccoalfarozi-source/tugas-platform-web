import Link from 'next/link';

export async function getStaticProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products/categories');
    
    if (!res.ok) throw new Error('API sedang down atau memblokir Vercel');
    
    const categories = await res.json();

    return {
      props: { categories }, 
    };
  } catch (error) {
    return {
      props: { 
        categories: ["electronics", "jewelery", "men's clothing", "women's clothing"] 
      }, 
    };
  }
}

export default function Home({ categories }) {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-200">
      <main className="max-w-4xl mx-auto px-6 py-20">
        
        <header className="mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Nexus Catalog.
          </h1>
          <p className="text-lg text-slate-500 max-w-xl leading-relaxed">
            Eksplorasi koleksi minimalis dengan kualitas maksimal. Temukan gaya dan kebutuhan harianmu di sini.
          </p>
        </header>

        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">Kategori Pilihan</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Link 
                href={`/category/${category}`} 
                key={index} 
                className="group bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-start justify-between min-h-[140px]"
              >
                <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium capitalize text-slate-700 group-hover:text-blue-600 transition-colors mt-4">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col sm:flex-row gap-4">
          <Link href="/products" className="inline-flex justify-center items-center px-6 py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors shadow-sm">
            Lihat Semua Produk 
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </Link>
          <Link href="/search" className="inline-flex justify-center items-center px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
            Pencarian Produk 
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </Link>
        </section>

      </main>
    </div>
  );
}