import { NextResponse } from "next/server";

export async function GET() {
  try {
    const promises = Array.from({ length: 10 }, () => 
      fetch('https://www.themealdb.com/api/json/v1/1/random.php')
    );
    
    const responses = await Promise.all(promises);

    for (const res of responses) {
      if (!res.ok) {
        throw new Error(`Gagal fetch dari TheMealDB: ${res.statusText}`);
      }
    }
    
    const data = await Promise.all(responses.map(res => res.json()));
    
    const randomMeals = data.map(item => item.meals[0]);

    return NextResponse.json(randomMeals, { status: 200 });

  } catch (error) {
    console.error("Error di /api/explore:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data dari TheMealDB (sisi server)" },
      { status: 500 }
    );
  }
}