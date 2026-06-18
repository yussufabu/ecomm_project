import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    console.log("Message sent:", form);

    setSuccess(true);

    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT SIDE (INFO PANEL) */}
        <div className="bg-black text-white p-10 flex flex-col justify-center">

          <h1 className="text-3xl font-bold mb-4">
            Get in Touch
          </h1>

          <p className="text-gray-300 mb-6">
            We’d love to hear from you. Whether you have a question about products, pricing, or anything else — our team is ready to help.
          </p>

          <div className="space-y-4 text-sm text-gray-300">

            <p>📍 Lagos, Nigeria</p>
            <p>📧 support@mystore.com</p>
            <p>📞 +234 800 000 0000</p>

          </div>

        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="p-10">

          <h2 className="text-2xl font-semibold mb-6">
            Send us a message
          </h2>

          {success && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">
              Message sent successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Your message..."
              value={form.message}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg h-32 resize-none focus:outline-none focus:ring-2 focus:ring-black"
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;
