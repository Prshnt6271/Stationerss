// import React, { useRef, useEffect } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Text, Plane } from "@react-three/drei";

// function Pencil() {
//   const pencilRef = useRef();

//   // This hook makes the pencil auto-rotate slightly on every frame
//   useFrame(() => {
//     if (pencilRef.current) {
//       pencilRef.current.rotation.y += 0.005;
//     }
//   });

//   // This hook handles the TILT rotation based on the window's scroll position
//   useEffect(() => {
//     const handleScroll = () => {
//       if (pencilRef.current) {
//         const scrollY = window.scrollY;
//         pencilRef.current.rotation.z = (Math.PI / 2) + (scrollY * 0.002);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <group ref={pencilRef} rotation={[0, 0, Math.PI / 2]}>
//       {/* Pencil Body (Red) */}
//       <mesh>
//         <cylinderGeometry args={[0.2, 0.2, 4, 32]} />
//         <meshStandardMaterial color="#c41e3a" roughness={0.6} metalness={0.2} />
//       </mesh>

//       {/* Black band at the end */}
//       <mesh position={[0, -1.8, 0]}>
//         <cylinderGeometry args={[0.2, 0.2, 0.4, 32]} />
//         <meshStandardMaterial color="black" />
//       </mesh>

//       {/* Pencil Tip (Wood) */}
//       <mesh position={[0, 2.25, 0]}>
//         <coneGeometry args={[0.2, 0.5, 32]} />
//         <meshStandardMaterial color="#E2B38A" />
//       </mesh>

//       {/* Pencil Lead (Graphite) */}
//       <mesh position={[0, 2.5, 0]}>
//         <coneGeometry args={[0.05, 0.2, 32]} />
//         <meshStandardMaterial color="#36454F" />
//       </mesh>

//       {/* AUTHENTIC TEXT WITH BACKGROUND PLATE (No font file needed) */}
//       <group position={[0, 0, 0.205]} rotation={[0, 0, -Math.PI / 2]}>
//         {/* The black plate behind the text */}
//         <Plane args={[3.2, 0.35]} >
//             <meshStandardMaterial color="black" />
//         </Plane>
//         {/* The text itself, positioned slightly in front of the plate */}
//         <Text
//           position={[0, 0, 0.01]} 
//           fontSize={0.22}
//           color="#FFFFFF"
//           anchorX="center"
//           anchorY="middle"
//         >
//           KUNDKUND STATIONARY
//         </Text>
//       </group>
//     </group>
//   );
// }

// // The main App component 
// export default function Pencil_Animation() {
//   return (
//     <>
//       <div style={{ height: "200vh", background: "#f0f0f0" }} />
//       <div style={{
//         position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', background: "#f0f0f0"
//       }}>
//         <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
//           <ambientLight intensity={0.8} />
//           <directionalLight position={[10, 10, 5]} intensity={1.5} />
//           <Pencil />
//           <OrbitControls />
//         </Canvas>
//       </div>
//     </>
//   );
// }


import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Plane } from "@react-three/drei";
import { useNavigate } from "react-router-dom";   // ✅ add this

function Pencil() {
  const pencilRef = useRef();

  // This hook makes the pencil auto-rotate slightly on every frame
  useFrame(() => {
    if (pencilRef.current) {
      pencilRef.current.rotation.y += 0.005;
    }
  });

  // This hook handles the TILT rotation based on the window's scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (pencilRef.current) {
        const scrollY = window.scrollY;
        pencilRef.current.rotation.z = (Math.PI / 2) + (scrollY * 0.002);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <group ref={pencilRef} rotation={[0, 0, Math.PI / 2]}>
      {/* Pencil Body (Red) */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 4, 32]} />
        <meshStandardMaterial color="#c41e3a" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Black band at the end */}
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.4, 32]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* Pencil Tip (Wood) */}
      <mesh position={[0, 2.25, 0]}>
        <coneGeometry args={[0.2, 0.5, 32]} />
        <meshStandardMaterial color="#E2B38A" />
      </mesh>

      {/* Pencil Lead (Graphite) */}
      <mesh position={[0, 2.5, 0]}>
        <coneGeometry args={[0.05, 0.2, 32]} />
        <meshStandardMaterial color="#36454F" />
      </mesh>

      {/* AUTHENTIC TEXT WITH BACKGROUND PLATE (No font file needed) */}
      <group position={[0, 0, 0.205]} rotation={[0, 0, -Math.PI / 2]}>
        {/* The black plate behind the text */}
        <Plane args={[3.2, 0.35]} >
          <meshStandardMaterial color="black" />
        </Plane>
        {/* The text itself, positioned slightly in front of the plate */}
        <Text
          position={[0, 0, 0.01]} 
          fontSize={0.22}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
        >
          KUNDKUND STATIONERS
        </Text>
      </group>
    </group>
  );
}

// The main App component 
export default function Pencil_Animation() {
  const navigate = useNavigate();   

   useEffect(() => {
    // This timer will redirect the user after 5 seconds
    const timer = setTimeout(() => {
      // ✅ SET THE FLAG to remember the intro has been seen
       sessionStorage.setItem('introSeen', 'true');
      
      // Now navigate to the next part of the intro
      navigate("/book");
    }, 5000); // 5000ms = 5 seconds

    // Cleanup the timer if the component unmounts early
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <>
      <div style={{ height: "200vh", background: "#f0f0f0" }} />
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', background: "#f0f0f0"
      }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Pencil />
          <OrbitControls />
        </Canvas>
      </div>
    </>
  );
}
