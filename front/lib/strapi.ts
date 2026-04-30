import qs from 'qs'
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL

const QUERY_HOME_PAGE = {
  populate: {
    sections: {
      on: {
        'layout.hero-section': {
          populate: {
            image: {
              fields: ['url', 'alternativeText'],
            },
            link: {
              populate: true,
            },
          },
        },
      },
    },
  },
}

export async function getHomePage() {
  'use cache'
  const query = qs.stringify(QUERY_HOME_PAGE)
  const response = await getStrapiData(`/api/home-page?${query}`)
  return response.data
}

export async function getStrapiData(url: string) {
  try {
    const response = await fetch(`${BASE_URL}${url}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`)
    }
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching data from Strapi:', error)
    return null
  }
}

export async function registerUserService(userData: object) {
  const url = `${BASE_URL}/api/auth/local/register`

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    const data = await response.json()
    console.log('Data', data)
    return data
  } catch (error) {
    console.error('Error registering user:', error)
    throw error
  }
}

export async function loginUserService(userData: object) {
  const url = `${BASE_URL}/api/auth/local`

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    const data = await response.json()
    console.log('Data', data)
    return data
  } catch (error) {
    console.error('Error logging in user:', error)
    throw error
  }
}
