// app/resep/[id]/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import styles from "../../resep.module.css";

export default function EditRecipePage() {
  const [namaResep, setNamaResep] = useState("");
  const [bahanResep, setBahanResep] = useState("");
  const router = useRouter();
  const params = useParams(); 

  const id = params.id; 

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const ambilDataResep = async () => {
        try {
          const response = await fetch(`/api/resep/${id}`);
          if (!response.ok) {
            throw new Error("Gagal mengambil data resep");
          }
          const data = await response.json();
          
          setNamaResep(data.nama);
          setBahanResep(data.bahan);
        } catch (err: any) {
          setError(err.message || "Terjadi kesalahan");
        } finally {
          setIsLoading(false);
        }
      };
      ambilDataResep();
    }
  }, [id]);


  const handleEditResep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaResep || !bahanResep) {
      setError("Nama resep dan bahan tidak boleh kosong!");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/resep/${id}`, {
        method: 'PUT',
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
        throw new Error(errorData.message || 'Gagal menyimpan perubahan');
      }

      console.log('Resep berhasil di-update!');
      router.push("/resep"); 
      router.refresh(); 

    } catch (err: any) {
      console.error("Terjadi kesalahan:", err);
      setError(err.message || "Terjadi kesalahan saat menyimpan.");
    } finally {
      setIsLoading(false);
    }
  };

  // tampilan loading
  if (isLoading && !namaResep) {
     return <div className={styles.alert}>Memuat data resep untuk diedit...</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Edit Resep</h1>
      <div className={styles.formCard} style={{ maxWidth: "600px", margin: "0 auto" }}>
        <form onSubmit={handleEditResep}>
          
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
              disabled={isLoading}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
            {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </div>
  );
}