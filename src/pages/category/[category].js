import Link from 'next/link';

export async function getServerSideProps(context) {
  const { category } = context.params;
  let products = [];
  
  try {
    const res = await fetch(`https://fakestoreapi.com/products/category/${category}`);
    if (!res.ok) throw new Error('API Vercel diblokir');
    products = await res.json();
  } catch (error) {
    console.log('Gagal ambil data kategori dari API');
  }

  return {
    props: { products, categoryName: category },
  };
}

export default function CategoryProducts({ products, categoryName }) {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-200 py-10">
      <main className="max-w-5xl mx-auto px-6">
        
        <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-8 font-medium">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Kembali ke Beranda
        </Link>
        
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2 capitalize">
            Kategori: {categoryName}
          </h1>
          <p className="text-slate-500">Menampilkan hasil dari filter kategori.</p>
        </header>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
            <p className="text-slate-500">Katalog sedang disiapkan, silakan kembali lagi nanti.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
                <div className="h-40 w-full mb-4 flex items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                  <img src={product.image} alt={product.title} className="max-h-full object-contain mix-blend-multiply" />
                </div>
                <h2 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2">{product.title}</h2>
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                  <span className="text-lg font-bold text-slate-900">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}