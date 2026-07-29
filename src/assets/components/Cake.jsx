import React from 'react'
import Caketemplate from "./Caketemplate.png";
import { Link } from "react-router-dom";

const Cake = () => {
  return (
    <div>
    <div>
        <img src={Caketemplate} alt="" />
      </div>
      <Link to="/about">
      <div className="flex p-20 gap-24 rounded">
        <div  className="h-100 w-100  bg-white p-6 shadow-lg rounded-lg">
          <img  src="https://images.pexels.com/photos/33529693/pexels-photo-33529693.jpeg" alt="" />
           <h2 className=" flex items-center justify-center font-bold text-2xl">Wedding Cake</h2>
           <p className=" flex items-center justify-center">For all the cho lover out there the fruits is prepared from a rich ganache compoundto provide it a thick texture</p>
        </div>
        <div  className="h-100 w-100 bg-white p-6 shadow-lg rounded-lg">
          <img  src="https://images.pexels.com/photos/1291712/pexels-photo-1291712.jpeg" alt="" />
          <h2 className=" flex items-center justify-center font-bold text-2xl">chocolate Cake</h2>
           <p>For all the cho lover out there the fruits is prepared from a rich ganache compoundto provide it a thick texture</p>
        
        </div>
        <div  className="h-100 w-100 bg-white p-6 shadow-lg rounded-lg">
          <img  src="https://images.pexels.com/photos/10891145/pexels-photo-10891145.jpeg" alt="" />
          
            <h2 className=" flex items-center justify-center font-bold text-2xl">pineapple Cake</h2>
           <p>For all the cho lover out there the fruits <br/>is prepared from a rich ganache<br/> compoundto provide it a thick texture</p>
        
        </div>
    </div>
    <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/12118046/pexels-photo-12118046.jpeg" alt="" />
        <h1 className=' text-2xl'>Chocolate cake</h1>
        <h2 className='font-bold text-2xl'>Rs.599</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100  bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/30233124/pexels-photo-30233124.jpeg" alt="" />
        <h1  className=' text-2xl'>Berry cream cake</h1>
        <h2 className='font-bold text-2xl'>Rs.499</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>20% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg">
        <img  src="https://images.pexels.com/photos/31999343/pexels-photo-31999343.jpeg" alt="" />
        <h1  className=' text-2xl'>anniversary cake</h1>
        <h2 className='font-bold text-2xl'>Rs.579</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>40% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100  bg-white shadow-lg rounded-lg">
        <img  src="https://images.pexels.com/photos/29533823/pexels-photo-29533823.jpeg" alt="" />
        <h1  className=' text-2xl'>venilla cake</h1>
        <h2 className='font-bold text-2xl'>Rs.1029</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>44% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/5859948/pexels-photo-5859948.jpeg" alt="" />
        <h1  className=' text-2xl'>Strovery cake</h1>
        <h2 className='font-bold text-2xl'>Rs.344</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>32% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/30445121/pexels-photo-30445121.jpeg" alt="" />
        <h1  className=' text-2xl'>Rose cake</h1>
        <h2 className='font-bold text-2xl'>Rs.499</h2>
        <button className='bg-yellow-600 text-xl rounded-2xl text-white'>45% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>

    </div>
    <div>
      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer">
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt8prodlp/products/p-jack-daniels-chocolate-cake-1-kg--200340-m.jpg" alt="" />
        <h1 className=''>Chocolate cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt8prodlp/products/p-delectable-red-velvet-cake-200345-m.jpg" alt="" />
        <h1 >Red Velvet cake</h1>
        <h2 className='font-bold text-xl'>Rs.499</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>20% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img  src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt8prodlp/products/p-crunchy-butterscotch-cake-200358-m.jpg" alt="" />
        <h1  className=''>Butterscotch cake</h1>
        <h2 className='font-bold text-xl'>Rs.579</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>40% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100  bg-white shadow-lg rounded-lg ">
        <img  src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt8prodlp/products/p-yummy-chocolate-cupcakes-200369-m.jpg" alt="" />
        <h1  className=''>Chocolate cups cake</h1>
        <h2 className='font-bold text-xl'>Rs.1029</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>44% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/newtheme/176606131862-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>Birthday cake</h1>
        <h2 className='font-bold text-xl'>Rs.344</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>32% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/cakes2026/17747103641-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>blue cake</h1>
        <h2 className='font-bold text-xl'>Rs.499</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>45% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/newtheme/176580608153-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1 className=''>Strawberry Blast cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 bg-white shadow-lg rounded-lg ">
        <img src="https://cdnnew.igp.com/f_auto,q_auto,t_pnopt8prodlp/products/p-delicious-pineapple-cake-200355-m.jpg" alt="" />
        <h1 className=''>Pineapple cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
    </div>

    <div>
      
    </div>
    <div>
      <div className="flex gap-4 items-center justify-center p-10  cursor-pointer">
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/oscar/171950072836-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1 className=''>Chocolate cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/newtheme/1766060301100-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1 >Red Velvet cake</h1>
        <h2 className='font-bold text-xl'>Rs.499</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>20% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img  src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/oscar/17191444625-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>Butterscotch cake</h1>
        <h2 className='font-bold text-xl'>Rs.579</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>40% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100  border-gray-400 border rounded-b ">
        <img  src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/themecake/176484680122-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>Chocolate cups cake</h1>
        <h2 className='font-bold text-xl'>Rs.1029</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>44% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/newtheme/176588346586-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>Birthday cake</h1>
        <h2 className='font-bold text-xl'>Rs.344</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>32% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/themecake/176483379943-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1  className=''>blue cake</h1>
        <h2 className='font-bold text-xl'>Rs.499</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>45% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/themecake/176483378940-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1 className=''>Strawberry Blast cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600 rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-70 w-100 border-gray-400 border rounded-b ">
        <img src="https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/mother/1777645303cake_3-800x800.jpg?tr=h-310,w-310,dpr-1.5,q-70" alt="" />
        <h1 className=''>Pineapple cake</h1>
        <h2 className='font-bold text-xl'>Rs.599</h2>
        <button className='bg-yellow-600  rounded-xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
    </div>
    </div>
    </div>
    </Link>
    </div>

  )
}

export default Cake
