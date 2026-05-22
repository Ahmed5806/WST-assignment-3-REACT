import {useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'

function App() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1000)
    const t2 = setTimeout(() => setStep(2), 2000)
    const t3 = setTimeout(() => setStep(3), 3000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <div className="flex flex-col justify-center items-center"> 
      <h1 className="block text-center w-full text-3xl">Image Loader</h1>
      {step >= 1 && (
        <img src="https://imgs.search.brave.com/E9huRgEAhLMwjPF4MBnD0uEjOYs9Nhu_yjECQKmxkA8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YmFsdGFuYS5jb20v/aW1hZ2VjYWNoZS90/aHVtYm5haWxzLzg4/MTkvMjkweDE4MC5w/bmc" alt="img1" width="200" className="m-2" />
      )}

      {step >= 2 && (
        <img src="https://imgs.search.brave.com/l5SSFflnk2-5uip35nKV9Yo442KDBen5uhSUy8i9k9w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNDE0/OTI0MS5qcGc" alt="img2" width="200"  className="m-2"/>
      )}

      {step >= 3 && (
        <img src="https://imgs.search.brave.com/9tCyS6rjzr9GjB6Kt_C_1VpTG9ct04otw-i3mNqVdYg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNDE0/OTMxNy5qcGc" alt="img3" width="200" className="m-2"/>
      )}
    </div>
  )
}

export default App
