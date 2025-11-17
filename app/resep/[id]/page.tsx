"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./resep-detail.module.css";

interface Resep {
  id: number;
  nama: string;
  bahan: string;
}

export default function HalamanDetailResep() {
  const params = useParams();
  const id = Number(params.id);
  const [resep, setResep] = useState<Resep | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ambilResep = async () => {
      if (!id) {
        setIsLoading(false);
        setError("ID resep tidak valid.");
        return;
      }
      try {
        setIsLoading(true);
        const response = await fetch(`/api/resep/${id}`);
        if (!response.ok) {
          if (response.status === 404) {
            setError("Resep tidak ditemukan.");
          } else {
            throw new Error('Gagal memuat resep');
          }
        } else {
          const data = await response.json();
          setResep(data);
        }
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan");
      } finally {
        setIsLoading(false);
      }
    };

    ambilResep();
  }, [id]);

  if (isLoading) {
    return <div className={styles.alert}>Memuat...</div>;
  }

  if (error) {
    return (
      <div className={styles.alert}>
        <h2>{error}</h2>
        <Link href="/resep" className={styles.backLink}>
          Kembali ke Daftar Resep
        </Link>
      </div>
    );
  }

  if (!resep) {
    return (
      <div className={styles.alert}>
        <h2>Resep Tidak Ditemukan!</h2>
        <p>Resep yang Anda cari mungkin telah dihapus.</p>
        <Link href="/resep" className={styles.backLink}>
          Kembali ke Daftar Resep
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.grid}>
          <div className={styles.imageContainer}>
            <span>Gambar Resep</span>
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{resep.nama}</h1>
            <h2 className={styles.subtitle}>Bahan-bahan:</h2>
            <p className={styles.ingredients}>{resep.bahan}</p>
            <Link href="/resep" className={styles.backLink}>
              &larr; Kembali ke Daftar Resep
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
