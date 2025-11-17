"use client";

import { useState, useEffect } from "react";
import styles from "../resep/resep.module.css"; 

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string; 
  strInstructions: string;
}

export default function ExplorePage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomMeals = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch('/api/explore'); 
      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server proxy');
      }
      const data = await response.json();
      setMeals(data); 

    } catch (err: any) {
      console.error(err);
      setError("Gagal mengambil data. Coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomMeals();
  }, []);

  return (
    
    <div className={styles.container}>
      
      <h1 className={styles.title}>Jelajahi Resep dari Seluruh Dunia</h1>
      
      <p className="text-center mb-3 text-muted"> 
        Resep-resep ini diambil dari TheMealDB Public API
      </p>

      <div className="text-center mb-4">
        <button 
          onClick={fetchRandomMeals} 
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Memuat...' : 'Ambil Resep Acak Lainnya'}
        </button>
      </div>

      <div className={styles.recipeList} style={{ gridColumn: '1 / -1' }}>
        {isLoading && (
          <div className={styles.alert}>Memuat resep dari API eksternal...</div>
        )}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {!isLoading && !error && meals.map((meal) => (
          
          <div key={meal.idMeal} className={styles.recipeCard}>
            
            <div 
              className={styles.recipeImage}
              style={{ background: 'none' }}
            >
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover' 
                }}
              />
            </div>

            <div className={styles.recipeCardContent}>
              <h5>{meal.strMeal}</h5>
              <p style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  color: '#718096',
                  marginBottom: '1rem',
                  lineHeight: '1.6'
              }}>
                {meal.strInstructions || "Tidak ada instruksi."}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}