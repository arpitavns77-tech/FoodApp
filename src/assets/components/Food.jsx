import React from 'react'
import { Link } from "react-router-dom";

const Food = () => {
  return (
    <div>
      <div>
        {/* <img src={template} alt="" /> */}
              {/* <img className='bg-red-300 h-screen w-screen'  src="template.png" alt="" /> */}
      </div>
      <Link to="/Contect">
      <div className="flex p-20 gap-24 rounded">
        <div  className="h-100 w-100 bg-white shadow-lg rounded-lg">
          <img className='' src="https://images.pexels.com/photos/7813572/pexels-photo-7813572.jpeg" alt="" />
          <h1 className=' text-2xl'>Piza</h1>
        <h2 className='font-bold text-2xl'>Rs.499</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>12% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      
        </div>
        <div  className="h-100 w-100 bg-white shadow-lg rounded-lg">
          <img className='rounded-4xl' src="https://images.pexels.com/photos/15141035/pexels-photo-15141035.jpeg" alt="" />
          <h1 className=' text-2xl'>Burger</h1>
        <h2 className='font-bold text-2xl'>Rs.123</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>80% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      
        </div>
        <div  className="h-100 w-100 bg-white shadow-lg rounded-lg">
          <img className='rounded-4xl' src="https://images.pexels.com/photos/3926121/pexels-photo-3926121.jpeg" alt="" />
          <h1 className=' text-2xl'>Fresh chaumin</h1>
        <h2 className='font-bold text-2xl'>Rs.324</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>80% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      
        </div>
      </div>

      
      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/22119670/pexels-photo-22119670.jpeg" alt="" />
        <h1 className=' text-2xl'>Burger</h1>
        <h2 className='font-bold text-2xl'>Rs.123</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>80% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/16483889/pexels-photo-16483889.jpeg" alt="" />
        <h1 className=' text-2xl'>Veg manchurian</h1>
        <h2 className='font-bold text-2xl'>Rs.120</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/13443242/pexels-photo-13443242.jpeg" alt="" />
        <h1 className=' text-2xl'>Special momoj</h1>
        <h2 className='font-bold text-2xl'>Rs.80</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>34% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://images.pexels.com/photos/13041630/pexels-photo-13041630.jpeg" alt="" />
        <h1 className=' text-2xl'>pani batase</h1>
        <h2 className='font-bold text-2xl'>Rs.80</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>4% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      </div>
      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
        
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://assets.box8.co.in/square/web/category/372" alt="" />
        <h1 className=' text-2xl'>Veg roll</h1>
        <h2 className='font-bold text-2xl'>Rs.140</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://assets.box8.co.in/square/web/category/282" alt="" />
        <h1 className=' text-2xl'>Panir tikka</h1>
        <h2 className='font-bold text-2xl'>Rs.129</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://assets.box8.co.in/square/web/category/198" alt="" />
        <h1 className=' text-2xl'>kari chawal</h1>
        <h2 className='font-bold text-2xl'>Rs.245</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>54% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://assets.box8.co.in/square/web/category/1119" alt="" />
        <h1 className=' text-2xl'>lacha parathe with panir</h1>
        <h2 className='font-bold text-2xl'>Rs.599</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>9% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      </div>

      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/63/07/1/Oey61BTvKAEV0tVQz4gU_untitled-1868.jpg" alt="" />
        <h1 className=' text-2xl'>Fruit bread</h1>
        <h2 className='font-bold text-2xl'>Rs.129</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/38/49/05/E2DPzYkQgGkM7QXntE1Q_Instant-pot-pot-roast-2895.jpg" alt="" />
        <h1 className=' text-2xl'>Potato nonveg</h1>
        <h2 className='font-bold text-2xl'>Rs.459</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>34% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/99/47/6/j7L11nRQNeKACth1WJkg_easy-beef-broccoli-stir-fry-6106.jpg" alt="" />
        <h1 className=' text-2xl'>Nonveg rice</h1>
        <h2 className='font-bold text-2xl'>Rs.599</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>20% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/11/70/31/ieo2HguHQEiy7VYnh9cT_0S9A5095.jpg" alt="" />
        <h1 className=' text-2xl'>Suji pasta</h1>
        <h2 className='font-bold text-2xl'>Rs.150</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>23% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      </div>

      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/30/97/7/7GmgWw4TTUCCw7xGKQAP_0S9A6434.jpg" alt="" />
        <h1 className=' text-2xl'>French fries</h1>
        <h2 className='font-bold text-2xl'>Rs.180</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>8% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/28/18/77/ZyG0h2VYRjei7iPFSWNI_food.com-14.jpg" alt="" />
        <h1 className=' text-2xl'>Egg kari</h1>
        <h2 className='font-bold text-2xl'>Rs.499</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>10% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/63/78/6/NrPa79ZESEOqMlMoFDos_fajitas-3.jpg" alt="" />
        <h1 className=' text-2xl'>fresh roti salad</h1>
        <h2 className='font-bold text-2xl'>Rs.199</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>21% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/10/58/65/G9Ez7rFmQOmtdHERTPgK_AWC%25204%2520-%2520final_2.png" alt="" />
        <h1 className=' text-2xl'>Rajma veg</h1>
        <h2 className='font-bold text-2xl'>Rs.239</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>40% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      </div>

      <div className="flex gap-4 items-center justify-center p-10 cursor-pointer ">
      <div className="h-90 w-80 bg-white shadow-lg rounded-lg">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/11/05/48/N7DcpuhBRW2ahWsyzNAw_0S9A6275.jpg" alt="" />
        <h1 className=' text-2xl'>Fast food veg</h1>
        <h2 className='font-bold text-2xl'>Rs234</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>43% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 border-2">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/40/49/7/iUlxb54sSWaD9Zp44kfP_FGgWFV4mSVq8aISp1eQG_baked%2520wings%2520(1%2520of%25204).jpg" alt="" />
        <h1 className=' text-2xl'>Ckecken rost</h1>
        <h2 className='font-bold text-2xl'>Rs.349</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>13% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 border-2">
        <img src="https://img.sndimg.com/food/image/upload/f_auto,c_thumb,q_55,w_500,ar_4:3/v1/img/recipes/91/72/1/fwse6E9R1CAHFHEee88A_twice-baked-mashed-potatpes-2762.jpg" alt="" />
        <h1 className=' text-2xl'>fresh food detend</h1>
        <h2 className='font-bold text-2xl'>Rs.229</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>26% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      <div className="h-90 w-80 border-2">
        <img src="https://assets.box8.co.in/square/web/category/200" alt="" />
        <h1 className=' text-2xl'>Sahi panir for special</h1>
        <h2 className='font-bold text-2xl'>Rs.199</h2>
        <button className='bg-orange-400 text-2xl rounded-2xl text-white'>20% OFF</button>
        <h1 className='text-gray-600'>Earliest Delivery: <spna className='text-emerald-600'>Today</spna></h1>
      </div>
      </div>
      </Link>
      
    </div>
  )
}

export default Food
