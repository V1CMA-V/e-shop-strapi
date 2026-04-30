import { cookies } from 'next/headers'
import { type NextRequest, NextResponse } from 'next/server'

const protectedRoutes: string[] = ['/dashboard']

function checkIsProtectedRoute(path: string) {
  return protectedRoutes.some((route) => path.startsWith(route))
}

export async function proxy(request: NextRequest) {
  const currentPath = request.nextUrl.pathname
  const isProtectedRoute = checkIsProtectedRoute(currentPath)

  if (!isProtectedRoute) return NextResponse.next()

  // La ruta, es una ruta protegida, por lo tanto, debemos verificar si el usuario está autenticado
  try {
    // 1. Validar si el usuario tiene el token jwt
    // 2. Si el usuario exite en la base de datos
    // 3. Si el usuario esta activo (bloqueado?)

    const cookieStore = await cookies()
    const jwt = cookieStore.get('jwt')?.value

    if (!jwt) {
      return NextResponse.redirect(new URL('/signin', request.url))
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/users/me`,
      {
        headers: {
          Authorization: `Bearer ${jwt}`,
          'Content-Type': 'application/json',
        },
      },
    )
    const userResponse = await response.json()
    console.log('User Response', userResponse)

    if (!userResponse) {
      return NextResponse.redirect(new URL('/signin', request.url))
    }

    // Le dejamos pasar a la ruta protegida
    return NextResponse.next()
  } catch (error) {
    console.error('Error verifying user authentication:', error)
    return NextResponse.redirect(new URL('/signin', request.url))
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
    '/dashboard/:path*',
  ],
}
