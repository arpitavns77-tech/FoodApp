import React from "react";

const Footer = () => {
  return (
    <footer className=" text-black bg-orange-400 py-6 px-4 md:px-16 p-10">
      <div className=" grid grid-cols-1 md:grid-cols-3 gap-8">
<div>
    <h2 className="text-lg font-bold mb-4">About</h2>
    <h1>Customize</h1>
    <h1>Blog</h1>
    <h1>Offer</h1>
    <h1>Privacy policy </h1>
</div>
       
      <div>
        <h2 className="text-lg font-bold mb-4">Quick Links</h2>
        <ul>
            <li><a href="\" className="hover: underline text-gray-600">Home</a></li>
            <li><a href="\Food" className="hover: underline text-gray-600">Food</a></li>
            <li><a href="\Cake" className="hover: underline text-gray-600">Cake</a></li>
            <li><a href="\Contect" className="hover: underline text-gray-600">Contect</a></li>
        </ul>
      </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-center items-center">
          <p className="mt-4 md:mt-0">
           Copyright © 2026 Foodie. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;