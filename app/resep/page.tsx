"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./resep.module.css";

interface Resep {
  id: number;
  nama: string;
  bahan: string;
  createdAt: string;
}

export default function HalamanResep() {
  const [daftarResep, setDaftarResep] = useState<Resep[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ambilResep = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/resep');
        if (!response.ok) {
          throw new Error('Gagal memuat resep');
        }
        const data = await response.json();
        setDaftarResep(data);
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan");
      } finally {
        setIsLoading(false);
      }
    };

    ambilResep();
  }, []);


  const handleHapusResep = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus resep ini?')) {
      return;
    }

    try {
      const response = await fetch(`/api/resep/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus resep');
      }

      setDaftarResep(daftarResep.filter((resep) => resep.id !== id));
      
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Gagal menghapus resep");
    }
  };

  return (
    <div className={styles.container}>
      
      <div className={styles.titleContainer}> 
        <h1 className={styles.title}>Koleksi Resep</h1>
        <Link href="/resep/new" className="btn btn-primary">
          + Tambah Resep Baru
        </Link>
      </div>

      <div className={styles.recipeList} style={{ gridColumn: '1 / -1' }}>
        
        {isLoading && (
          <div className={styles.alert}>Memuat resep dari database...</div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!isLoading && !error && daftarResep.length === 0 && (
          <div className={styles.alert}>
            Belum ada resep. Silakan tambahkan resep baru!
          </div>
        )}

        {!isLoading && !error && daftarResep.map((resep) => (
          <div key={resep.id} className={styles.recipeCard}>
            <div className={styles.recipeImage}>
              <span>Resep</span>
            </div>
            <div className={styles.recipeCardContent}>
              <h5>{resep.nama}</h5>
              <p>{resep.bahan}</p>
              <div className={styles.recipeCardActions}>
                <Link 
                  href={`/resep/${resep.id}/edit`} 
                  className="btn btn-sm btn-outline-warning"
                >
                  Edit
                </Link>

                <Link href={`/resep/${resep.id}`} className="btn btn-sm btn-outline-primary">
                  Lihat
                </Link>
                <button
                  onClick={() => handleHapusResep(resep.id)}
                  className="btn btn-sm btn-outline-danger"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}