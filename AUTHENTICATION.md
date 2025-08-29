# Authentication Setup

This project uses NextAuth.js v5 for authentication with email/password credentials.

## Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here-please-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

# Demo Credentials (replace with database integration in production)
DEMO_EMAIL=admin@example.com
DEMO_PASSWORD=password123
```

**Important**: Generate a secure secret for production using one of these methods:

**Method 1 - Node.js (recommended):**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Method 2 - Online generator:**
Visit: https://generate-secret.vercel.app/32

**Method 3 - PowerShell (Windows):**
```powershell
[System.Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

## Demo Credentials

For testing purposes, use these credentials:
- **Email**: admin@example.com
- **Password**: password123

## Features Implemented

✅ **Email/Password Authentication**
- Secure credentials provider
- Proper error handling
- Loading states

✅ **Session Management**
- JWT-based sessions
- Automatic session refresh
- Server-side session validation

✅ **Route Protection**
- Middleware-based protection
- Automatic redirects
- Protected dashboard routes

✅ **UI Components**
- Login page with form validation
- Sign-in component
- Sign-out component
- Error handling with user feedback

## File Structure

```
src/
├── lib/
│   ├── auth.ts          # Main NextAuth configuration
│   └── auth-utils.ts    # Helper functions for auth
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx # Login page
│   ├── (dashboard)/
│   │   └── dashboard/
│   │       └── page.tsx # Protected dashboard
│   └── api/auth/
│       └── [...nextauth]/
│           └── route.ts # NextAuth API routes
├── components/
│   ├── signin.tsx       # Reusable sign-in component
│   └── signout.tsx      # Reusable sign-out component
└── middleware.ts        # Route protection middleware
```

## Usage Examples

### Server Components (App Router)

```tsx
import { requireAuth } from "@/lib/auth-utils"

export default async function ProtectedPage() {
  const session = await requireAuth() // Redirects if not authenticated
  
  return <div>Hello {session.user?.email}!</div>
}
```

### Client Components

```tsx
"use client"
import { useSession } from "next-auth/react"

export default function ClientComponent() {
  const { data: session, status } = useSession()
  
  if (status === "loading") return <div>Loading...</div>
  if (!session) return <div>Not authenticated</div>
  
  return <div>Hello {session.user?.email}!</div>
}
```

## Production Considerations

### Database Integration

Replace the hardcoded credentials in `src/lib/auth.ts` with proper database lookup:

```typescript
// Example with bcrypt for password hashing
import bcrypt from 'bcryptjs'

async authorize(credentials) {
  const user = await db.user.findUnique({
    where: { email: credentials.email }
  })
  
  if (user && await bcrypt.compare(credentials.password, user.passwordHash)) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
    }
  }
  
  return null
}
```

### Security Best Practices

1. **Environment Variables**: Never commit `.env.local` to version control
2. **Password Hashing**: Use bcrypt or similar for password storage
3. **Rate Limiting**: Implement login attempt limiting
4. **HTTPS**: Always use HTTPS in production
5. **Secret Rotation**: Regularly rotate NEXTAUTH_SECRET

### Additional Features to Consider

- Password reset functionality
- Email verification
- Two-factor authentication
- Account registration
- Password strength requirements
- Session timeout handling

## Testing

Test the authentication flow:

1. Visit `/` - should redirect to dashboard if logged in, or show landing page
2. Visit `/login` - should show login form
3. Try invalid credentials - should show error message
4. Use valid credentials - should redirect to dashboard
5. Visit protected routes - should redirect to login if not authenticated
6. Sign out - should redirect to login page
