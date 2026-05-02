import { supabase } from '@/app/lib/supabase'

export async function GET() {
  const { data, error } = await supabase
    .from('routes')
    .select('*')
    .order('order_index')

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(data)
}