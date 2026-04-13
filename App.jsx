import { useState } from 'react'
import Header from './Header'
import Button from './Button'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen w-screen bg-white-500 text-white">
      <Header />
      
      <div className="flex flex-col items-center justify-center p-4 min-h-[calc(100vh-64px)]">
        <div className="flex flex-col items-center gap-8 text-center">
          
          <h1 className="text-5xl font-bold mb-8 text-white">
          </h1>

          <div className="flex flex-col items-center gap-6">
            <Button 
              label={`Log in (Count: ${count})`} 
              onClick={() => {
                setCount((prev) => prev + 1)
                console.log("Successfully logged in")
              }} 
            />
            
            <Button 
              label="Register" 
              onClick={() => {
                setCount(0)
                console.log("Registration successful")
              }} 
            />
          </div>
          
        </div>
      </div>
    </div>
  )
}