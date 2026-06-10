import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import franchiseImage from '../Images/franchise.jpg'; // replace with your actual image path

const FranchiseForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    townCity: '',
    state: '',
    postcodeZip: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,

      import.meta.env.VITE_EMAILJS_FRANCHISE_TEMPLATE_ID,

      formData,

      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setSuccess(true);

    setFormData({
      firstName: '',
      lastName: '',
      address: '',
      townCity: '',
      state: '',
      postcodeZip: '',
      email: '',
      phone: '',
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);

  } catch (error) {

    console.error("EmailJS Error:", error);

    alert("Failed to submit application. Please try again.");

  } finally {

    setLoading(false);

  }
};

  return (
    <>
  {success && (
    <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg">
      ✅ Application Submitted Successfully
    </div>
  )}
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-10 font-['Playfair_Display',serif]">
          Apply for <span className="border-b-4 border-amber-500">Franchise</span>
        </h2>

        {/* Two‑column grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left column – Form */}
          <div className="bg-gray-50 rounded-2xl shadow-lg p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-1">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-1">Town / City *</label>
                  <input
                    type="text"
                    name="townCity"
                    value={formData.townCity}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-1">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-1">Postcode / Zip *</label>
                  <input
                    type="text"
                    name="postcodeZip"
                    value={formData.postcodeZip}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md"
                disabled={loading}
              >

                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>

          {/* Right column – Image */}
          <div className="flex justify-center">
            <img
              src={franchiseImage}
              alt="Apply for franchise"
              className="w-full max-w-md rounded-2xl shadow-lg object-cover"
              style={{ aspectRatio: '600/400' }}
            />
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default FranchiseForm;