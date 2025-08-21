'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <div 
        className={`fixed inset-0 bg-black flex items-center justify-center transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative">
          {/* Outer glow rings */}
          <div 
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, rgba(249, 115, 22, 0.08) 30%, transparent 60%)',
              filter: 'blur(40px)',
              transform: isLoaded ? 'scale(1)' : 'scale(0)',
              left: '50%',
              top: '50%',
              opacity: isLoaded ? 1 : 0,
              marginLeft: '-200px',
              marginTop: '-200px'
            }}
          />
          <div 
            className="absolute inset-0 transition-all duration-1000 ease-out delay-200"
            style={{
              width: '350px',
              height: '350px',
              background: 'radial-gradient(circle, rgba(251, 146, 60, 0.25) 0%, rgba(251, 146, 60, 0.12) 40%, transparent 70%)',
              filter: 'blur(25px)',
              transform: isLoaded ? 'scale(1)' : 'scale(0)',
              left: '50%',
              top: '50%',
              opacity: isLoaded ? 1 : 0,
              marginLeft: '-175px',
              marginTop: '-175px'
            }}
          />
          
          {/* Main circular interface */}
          <div 
            className="relative transition-all duration-1000 ease-out delay-300"
            style={{
              width: '280px',
              height: '280px',
              perspective: '1000px',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0)',
              marginLeft: '-140px',
              marginTop: '-140px'
            }}
          >
            {/* Main ring */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                border: '32px solid transparent',
                borderImage: 'linear-gradient(45deg, rgba(249, 115, 22, 0.9), rgba(251, 146, 60, 0.7), rgba(254, 215, 170, 0.5)) 1',
                background: 'transparent',
                boxShadow: `
                  inset 0 0 60px rgba(249, 115, 22, 0.5),
                  0 0 80px rgba(249, 115, 22, 0.4),
                  0 0 120px rgba(249, 115, 22, 0.3),
                  0 0 160px rgba(249, 115, 22, 0.2)
                `,
                filter: 'blur(0.5px)'
              }}
            />
            
            {/* Top indicator line */}
            <div 
              className="absolute top-0 left-1/2 w-1 h-8 bg-gradient-to-b from-orange-200 via-orange-400 to-transparent rounded-full transition-all duration-1000 ease-out delay-500"
              style={{
                transformOrigin: 'center 140px',
                filter: 'blur(0.5px)',
                boxShadow: '0 0 10px rgba(254, 215, 170, 0.8)',
                marginLeft: '-2px',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'rotate(0deg)' : 'rotate(-90deg)'
              }}
            />
          </div>
          
          {/* Center glow */}
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-out delay-700"
            style={{
              width: '60px',
              height: '60px',
              background: 'radial-gradient(circle, rgba(254, 215, 170, 0.9) 0%, rgba(249, 115, 22, 0.5) 40%, transparent 80%)',
              borderRadius: '50%',
              filter: 'blur(8px)',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0)'
            }}
          />
        </div>
        
        {/* Grid background */}
        <div 
          className="absolute inset-0 opacity-[0.02] transition-opacity duration-1000 delay-1000"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            opacity: isLoaded ? 0.02 : 0
          }}
        />
      </div>
    </div>
  )
}

