import React from 'react'
import Link from "next/link";

function Navbar() {
  return (
    <nav className="container flex items-center justify-between mx-auto h-14" >

        {/* <h1 className="font-bold text-2xl" >Home</h1> */}
        <Link href="/" className="font-bold text-2xl" >Home</Link>
      
      
        <div className="flex gap-2" >

          {/* <p>Performance</p> */}
          <Link href="/performance" >Performance</Link>

          {/* <p>Reliability</p> */}
          <Link href="/reliability">Reliability</Link>

        </div>
      </nav>
  )
}

export default Navbar;