import { supabase } from './lib/supabase'

export default async function Home() {
  const { data: routes, error } = await supabase.from('routes').select('*')

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <main>
      <h1>BicycLA</h1>
      <h2>Routes</h2>
      {routes.map((route) => (
        <div key={route.id}>
          <h3>{route.name}</h3>
          <p>Difficulty: {route.difficulty}</p>
          <p>Locked: {route.is_locked ? 'Yes' : 'No'}</p>
        </div>
      ))}
    </main>
  )
}