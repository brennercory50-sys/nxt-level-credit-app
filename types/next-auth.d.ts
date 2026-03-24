
import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: string
      onboardingStatus: string
    }
  }

  interface User {
    role: string
    onboardingStatus: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: string
    onboardingStatus: string
  }
}
