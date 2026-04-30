'use client'

import { actions } from '@/app/actions'
import { type FormState } from '@/validations/auth'
import Link from 'next/link'
import { useActionState } from 'react'
import FormError from './form-error'
import { Button } from './ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'

const styles = {
  container: 'w-full max-w-md',
  header: 'space-y-1',
  title: 'text-3xl font-bold text-primary',
  content: 'space-y-4',
  fieldGroup: 'space-y-2',
  footer: 'flex flex-col',
  button: 'w-full',
  prompt: 'mt-4 text-center text-sm',
  link: 'ml-2 text-primary',
}

const INITIAL_STATE: FormState = {
  success: false,
  message: '',
  strapiError: null,
  zodErrors: null,
  data: {
    username: '',
    email: '',
    password: '',
  },
}

export default function SignUpForm() {
  const [formState, formAction] = useActionState(
    actions.auth.registerUserAction,
    INITIAL_STATE,
  )

  return (
    <div className={styles.container}>
      <form action={formAction}>
        <Card>
          <CardHeader className={styles.header}>
            <CardTitle className={styles.title}>Sign Up</CardTitle>
            <CardDescription>
              Enter your details to create a new account
            </CardDescription>
          </CardHeader>
          <CardContent className={styles.content}>
            <div className={styles.fieldGroup}>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                name="username"
                placeholder="username"
                defaultValue={formState.data?.username}
              />
              <FormError error={formState.zodErrors?.username} />
            </div>

            <div className={styles.fieldGroup}>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="name@example.com"
                defaultValue={formState.data?.email}
              />
              <FormError error={formState.zodErrors?.email} />
            </div>

            <div className={styles.fieldGroup}>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                name="password"
                placeholder="password"
                defaultValue={formState.data?.password}
              />
              <FormError error={formState.zodErrors?.password} />
            </div>
          </CardContent>

          <CardFooter className={styles.footer}>
            <Button type="submit" className={styles.button}>
              Sign Up
            </Button>
            {formState.strapiError && (
              <p className="text-red-500 text-xs italic mt-1 py-2">
                {formState.strapiError.message}
              </p>
            )}
          </CardFooter>
        </Card>

        <div className={styles.prompt}>
          Already have an account?{' '}
          <Link href="/signin" className={styles.link}>
            Sign in
          </Link>
        </div>
      </form>
    </div>
  )
}
