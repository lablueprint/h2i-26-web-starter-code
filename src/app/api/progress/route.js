import { supabase } from '@/app/lib/supabase'

export async function POST(request) {
  const { user_id, route_id, score } = await request.json()

  const { data, error } = await supabase
    .from('user_progress')
    .insert({ user_id, route_id, score })

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(data)
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const user_id = searchParams.get('user_id')

  const { data, error } = await supabase
    .from('user_progress')
    .select('*, routes(name, difficulty)')
    .eq('user_id', user_id)
    .order('completed_at', { ascending: false })

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(data)
}