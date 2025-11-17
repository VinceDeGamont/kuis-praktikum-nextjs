"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../resep.module.css";

export default function NewRecipePage() {
  const [namaResep, setNamaResep] = useState("");
  const [bahanResep, setBahanResep] = useState("");
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTambahResep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaResep || !bahanResep) {
      setError("Nama resep dan bahan tidak boleh kosong!");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      
      const response = await fetch('/api/resep', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: namaResep,
          bahan: bahanResep,
        }),
      });

      if (!response.ok) {
        
        const errorData = await response.json();
        throw new Error(errorData.message || 'Gagal menyimpan resep');
      }

      
      console.log('Resep berhasil disimpan!');
      
      
      router.push("/resep");
      router.refresh();

    } catch (err: any) {
      console.error("Terjadi kesalahan:", err);
      setError(err.message || "Terjadi kesalahan saat menyimpan resep.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Tambah Resep Baru</h1>
      <div className={styles.formCard} style={{ maxWidth: "600px", margin: "0 auto" }}>
        <form onSubmit={handleTambahResep}>
          
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="namaResep" className="form-label fw-bold">
              Nama Resep
            </label>
            <input
              type="text"
              className="form-control"
              id="namaResep"
              value={namaResep}
              onChange={(e) => setNamaResep(e.target.value)}
              placeholder="cth: Nasi Goreng"
              disabled={isLoading}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="bahanResep" className="form-label fw-bold">
              Bahan-bahan
            </label>
            <textarea
              className="form-control"
              id="bahanResep"
              rows={4}
              value={bahanResep}
              onChange={(e) => setBahanResep(e.target.value)}
              placeholder="cth: Nasi, Telur, Bawang..."
              disabled={isLoading}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : 'Tambah Resep'}
          </button>
        </form>
      </div>
    </div>
  );
}