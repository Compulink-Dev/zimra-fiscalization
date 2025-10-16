import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

// Mock database - replace with your actual database
const users: any[] = [
  // You can keep your existing admin user
  {
    id: 'admin',
    name: 'Admin',
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD, // This should be hashed in production
    role: 'admin'
  }
]

export const authOptions = {
  session: { strategy: 'jwt' as const },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(creds) {
        if (!creds?.email || !creds?.password) {
          return null
        }

        // Check hardcoded admin first
        const adminEmail = process.env.ADMIN_EMAIL
        const adminPassword = process.env.ADMIN_PASSWORD
        if (adminEmail && adminPassword && creds.email === adminEmail && creds.password === adminPassword) {
          return { 
            id: 'admin', 
            name: 'Admin', 
            email: adminEmail, 
            role: 'admin' 
          }
        }

        // Check registered users
        const user = users.find(user => user.email === creds.email)
        if (user) {
          // For demo, we'll compare plain text. In production, use bcrypt.compare
          const isPasswordValid = await bcrypt.compare(creds.password, user.password)
          if (isPasswordValid) {
            return {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role
            }
          }
        }

        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.role = token.role
        session.user.id = token.id
      }
      return session
    }
  },
  pages: {
    signIn: '/admin/login',
  },
}

const handler = NextAuth(authOptions as any)
export { handler as GET, handler as POST }