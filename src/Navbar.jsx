import React from 'react'
import  {Link} from 'react-router-dom'



const Navbar = () => {
  return (
    <div>
        <nav className='bg-orange-400 text-white p-4 fixed top-0 left-0 w-full'>
            <div className="flex justify-between items-center ">
                <h2 className="text-4xl font-bold ">TestYTesT</h2>
                <div className="flex gap-4 font-bold text-2xl">
      <Link to="/">Home</Link>
      <Link to="/Food">Food</Link>
      <Link to="/Cake">Cake</Link>
      <Link to="/Contect">Contect</Link>
      </div>
      </div>
      </nav>
     
    </div>

  )
}

export default Navbar
