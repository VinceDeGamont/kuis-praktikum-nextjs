import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container mt-5"> 
      
      <div 
        className="alert text-center p-5 rounded-3 shadow-lg" 
        style={{ 
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
          borderColor: '#f59e0b',
          color: '#92400e'
        }}
      >
        <h2 className="fw-bold">Halaman Tidak Ditemukan (Error 404)</h2>
        <p className="fs-5" style={{ color: '#b45309' }}>
          Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
        </p>
        
        <Link 
          href="/" 
          className="btn btn-lg mt-3 text-white"
          
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            fontWeight: '600'
          }}
        >
          Kembali ke Halaman Utama
        </Link>
      </div>
    </div>
  );
}