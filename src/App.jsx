import React, { useState, useEffect } from 'react'
import './style.css'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ScrollControls } from '@react-three/drei'
import Mac from './Mac'

const App = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className='w-full h-screen'>

      <div className="navbar border-b pb-3 flex gap-10 py-10 absolute top-0 left-1/2 -translate-x-1/2">
        {["iPhone", "iPad", "services", "ios", "mac", "products","iPhone", "iPad", "services", "ios", "mac", "products"].map((e, index) => (
          <a key={index} href="" className="text-white font-[400] text-sm capitalize">
            {e}
          </a>
        ))}
      </div>

      <div className='absolute text-white top-1/4 left-1/2 -translate-x-1/2 text-center'>
        <h3 className='text-4xl md:text-5xl lg:text-7xl tracking-tighter font-[700]'>macbook pro.</h3>
        <hr className='my-2' />
        <h5 className='text-sm md:text-base lg:text-lg'>oh soo pro!</h5>
      </div>
      {/* <Canvas camera={{fov: 17, position:[0,-10,120]}} style={{ width: '100%', height: '100%' }}></Canvas> */}
      <Canvas 
        
        camera={{
          fov: windowSize.width <= 768 ? 45 : 17, 
          position: windowSize.width <= 768 ? [0, -5, 80] : [0, -10, 120]
        }} 
        style={{ width: '100%', height: '100%' }}
      >
        {/* adding scroll controls */}
        <ScrollControls pages={3} damping={0.25}>
          <Mac />
        </ScrollControls>
      </Canvas>
    </div>
  )
}

export default App
























// import React, { useRef, useState } from 'react'
// import './index.css'
// import { useGSAP } from '@gsap/react'
// import gsap from 'gsap'


// const App = () => {

//   const [cirv, setcirv] = useState(0)

//   const random = gsap.utils.random(-500,500,10)

//   useGSAP(()=>{
//     gsap.to(".cir",{
//       x:cirv,
//       duration:0.5
//     })
//   },[cirv])

//   return (
//     <main>
//         <button onClick={()=>{
//           setcirv(random)
//         }}>move</button>
//         <div className="cir"></div>
//     </main>
   
//   )
// }

// export default App
