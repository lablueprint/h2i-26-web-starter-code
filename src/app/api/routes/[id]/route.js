import { supabase } from '@/app/lib/supabase'

export async function GET(request, { params }) {
  const { id } = await params

  const { data: route, error: routeError } = await supabase
    .from('routes')
    .select('*')
    .eq('id', id)
    .single()

  if (routeError) {
    return Response.json({ error: routeError.message }, { status: 500 })
  }

  const { data: steps, error: stepsError } = await supabase
    .from('route_steps')
    .select('*, quiz_questions(*, quiz_options(*))')
    .eq('route_id', id)
    .order('order_index')

  if (stepsError) {
    return Response.json({ error: stepsError.message }, { status: 500 })
  }

  return Response.json({ ...route, steps })
}