import { supabase } from '@/app/lib/supabase'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const stepId = searchParams.get('step_id')

  const query = supabase
    .from('quiz_questions')
    .select('*, quiz_options(*)')

  if (stepId) query.eq('step_id', stepId)

  const { data, error } = await query

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(data)
}