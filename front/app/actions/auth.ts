'use server'

import { registerUserService } from '@/lib/strapi'
import { signupFormSchema, type FormState } from '@/validations/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import z from 'zod'

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 1 week
  path: '/',
  httpOnly: true, // Only accessbile by the server
  domain: process.env.Host ?? 'localhost',
  secure: process.env.Node_ENV === 'production',
}

export async function registerUserAction(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const fields = {
    username: formData.get('username') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const validatedFields = signupFormSchema.safeParse(fields)

  if (!validatedFields.success) {
    const falttendErrors = z.flattenError(validatedFields.error)
    console.log('Flattened Errors', falttendErrors)

    return {
      success: false,
      message: 'Validation error',
      strapiError: null,
      zodErrors: falttendErrors.fieldErrors,
      data: {
        ...prevState.data,
        ...fields,
      },
    }
  }

  const response = await registerUserService(validatedFields.data)

  if (!response || response.error) {
    return {
      success: false,
      message: 'Error registering user',
      strapiError: response.error,
      zodErrors: null,
      data: fields,
    }
  }

  const cookieStore = await cookies()
  cookieStore.set( 'jwt', response.jwt, cookieConfig)
  redirect('/dashboard')
}
