// src/lib/api/products.ts
export interface Product {
  id: number
  title: string
  description?: string
  price?: number
  thumbnail?: string
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://deli.world-awards.org/api/v1/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    // Next.js cần revalidate hoặc no-cache
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`)
  }

  const json = await res.json()
  // Nếu API trả về dạng { data: [...] } thì đổi thành json.data
  return json.data ?? json
}
