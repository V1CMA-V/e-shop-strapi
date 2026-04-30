const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL

export async function getStrapiData(url: string) {
  try {
    const response = await fetch(`${BASE_URL}${url}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }
    const data = await response.json()
    return data.data
  } catch (error) {
    console.error('Error fetching data from Strapi:', error)
    return null
  }
}
