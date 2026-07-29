import React, { useState } from "react";
import { FaStar, FaShoppingCart, FaTruck } from "react-icons/fa";

const Contact = () => {
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(4);
  const [pincode, setPincode] = useState("");

  const price = 199;
  const total = quantity * price;

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleOrder = () => {
    alert("🎉 Your order has been placed successfully!");
  };

  const handleCart = () => {
    alert("🛒 Product added to cart!");
  };

  const checkDelivery = () => {
    if (pincode.length === 6) {
      alert("✅ Delivery Available");
    } else {
      alert("❌ Please enter a valid 6-digit pincode");
    }
  };

  return (
    <div className=" min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl max-w-4xl w-full p-8 ">

        <h1 className="text-6xl font-bold text-center mb-10 p-10 ">
          Order Section
        </h1>

        <div className=" md:grid-cols-2 gap-10 flex justify-center items-center">

          {/* Left Side */}

          {/* <div>
            <img
              src="/apple.jpg"
              alt="product"
              className="rounded-2xl shadow-lg w-full h-[420px] object-cover"
            />
          </div> */}

          {/* Right Side */}

          <div>

            <h2 className="text-4xl font-bold">
              Fresh food
            </h2>

            <p className="text-gray-600 mt-2">
              Fresh organic food  directly from restorent.
            </p>

            <h3 className="text-3xl text-orange-500 font-bold mt-4">
              ₹{price} / kg
            </h3>

            {/* Rating */}

            <div className="flex items-center mt-6">

              {[1, 2, 3, 4, 5].map((star) => (

                <FaStar
                  key={star}
                  size={28}
                  onClick={() => setRating(star)}
                  className={`cursor-pointer mr-2 ${
                    star <= rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />

              ))}

              <span className="ml-2 font-semibold">
                {rating}/5
              </span>

            </div>

            {/* Delivery */}

            <div className="bg-green-100 text-green-700 rounded-xl px-4 py-3 mt-6 flex items-center gap-3">
              <FaTruck />
              Delivery within 90 Minutes
            </div>

            {/* Quantity */}

            <div className="mt-8">

              <h3 className="font-semibold text-lg">
                Quantity
              </h3>

              <div className="flex items-center gap-4 mt-3">

                <button
                  onClick={decrease}
                  className="w-12 h-12 rounded-full bg-gray-200 hover:bg-gray-300 text-2xl"
                >
                  -
                </button>

                <span className="text-2xl font-bold">
                  {quantity} kg
                </span>

                <button
                  onClick={increase}
                  className="w-12 h-12 rounded-full bg-orange-500 text-white hover:bg-orange-600 text-2xl"
                >
                  +
                </button>

              </div>

            </div>

            {/* Total */}

            <div className="mt-8 text-2xl font-bold">
              Total : ₹{total}
            </div>

            {/* Pincode */}

            <div className="mt-8">

              <label className="font-semibold">
                Check Delivery
              </label>

              <div className="flex gap-3 mt-3">

                <input
                  type="text"
                  placeholder="Enter Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 border rounded-xl px-4 py-3 outline-none"
                />

                <button
                  onClick={checkDelivery}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-xl"
                >
                  Check
                </button>

              </div>

            </div>

            {/* Reviews */}

            <div className="mt-8 text-lg font-semibold">
              ⭐ 75 Reviews
            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-8">

              <button
                onClick={handleCart}
                className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-black"
              >
                <FaShoppingCart />
                Add to Cart
              </button>

              <button
                onClick={handleOrder}
                className="bg-orange-500 text-white px-8 py-3 rounded-xl hover:bg-orange-600"
              >
                Place Order
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;