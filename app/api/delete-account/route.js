import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic' // Bypass Next.js caching

export async function POST(req) {
  // Initialize Supabase inside the handler
  const supabaseServer = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    }
  )

  try {
    // Verify request
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Parse body
    const body = await req.json()
    if (!body?.userId) {
      return new Response(JSON.stringify({ error: 'User ID required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Delete from Auth
    const { error: authError } = await supabaseServer.auth.admin.deleteUser(body.userId)
    if (authError) {
      console.error('Auth deletion error:', authError)
      throw new Error(`Auth deletion failed: ${authError.message}`)
    }

    // Delete from users table
    const { error: dbError } = await supabaseServer
      .from('users')
      .delete()
      .eq('id', body.userId)

    if (dbError) {
      console.error('DB deletion error:', dbError)
      throw new Error(`DB deletion failed: ${dbError.message}`)
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('Complete error:', error)
    return new Response(JSON.stringify({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}