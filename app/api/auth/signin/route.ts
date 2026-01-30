import { NextRequest, NextResponse } from 'next/server'
import { verifyPassword, generateToken } from '@/lib/auth'
import { findUserByEmail } from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 })
    }

    const user = await findUserByEmail(email)
    if (!user || !verifyPassword(password, user.password)) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = generateToken({ id: user.id, name: user.name || '', email: user.email })

    return NextResponse.json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}