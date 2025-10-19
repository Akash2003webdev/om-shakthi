import React, { useRef, FormEvent } from "react";
import emailjs from "emailjs-com";

const ContactForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form) return;

    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    emailjs
      .send("service_h9tpssq", "template_i224e2f", formData, "O3bzTePxzglEpBwbj")
      .then(() => {
        alert("Message sent successfully ✅");
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to send message. Try again ❌");
      });
  };

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12
                       bg-clip-text text-transparent
                       bg-gradient-to-r from-blue-400 via-purple-500 to-yellow-400
                       drop-shadow-[0_0_15px_rgba(255,255,200,0.7)]">
          Get in Touch 💬
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_10px_25px_rgba(128,0,128,0.1)] hover:shadow-[0_15px_35px_rgba(255,105,180,0.2)] p-8 transition-all duration-300">
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="bg-white border border-gray-300 text-blue-700 font-semibold rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="bg-white border border-gray-300 text-blue-700 font-semibold rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                className="bg-white border border-gray-300 text-blue-700 font-semibold rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                required
                className="bg-white border border-gray-300 text-blue-700 font-semibold rounded-lg p-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
              <button
                type="submit"
                className="mt-3 bg-gradient-to-r from-blue-400 via-purple-500 to-yellow-400 text-white font-bold py-3 rounded-lg shadow-[0_0_10px_rgba(255,255,200,0.7)]
                           hover:shadow-[0_0_20px_rgba(255,255,200,0.9)] hover:scale-[1.02] transition-all duration-300"
              >
                Send Message 🚀
              </button>
            </form>
          </div>

          {/* Company Info + Map */}
          <div className="space-y-6">
            {/* Address & Contact */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_10px_25px_rgba(128,0,128,0.1)] hover:shadow-[0_15px_35px_rgba(255,105,180,0.2)] p-6 transition-all duration-300">
              <h3 className="text-xl font-bold mb-4
                             bg-clip-text text-transparent
                             bg-gradient-to-r from-blue-400 via-purple-500 to-yellow-400
                             drop-shadow-[0_0_10px_rgba(255,255,200,0.7)]">
                Our Office
              </h3>
              <p className="text-blue-700 drop-shadow-[0_0_3px_rgba(0,0,255,0.3)]">📍 123 Elegant Street, Wedding City, Country</p>
              <p className="text-purple-700 drop-shadow-[0_0_3px_rgba(128,0,128,0.3)]">📞 +1 (234) 567-8901</p>
              <p className="text-yellow-700 drop-shadow-[0_0_3px_rgba(255,255,0,0.3)]">✉️ contact@premiumprinting.com</p>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-[0_10px_25px_rgba(128,0,128,0.1)] hover:shadow-[0_15px_35px_rgba(255,105,180,0.2)] transition-all duration-300">
              <iframe
                title="Company Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019072114208!2d-122.41941518468138!3d37.77492977975957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808d0f7f8f0b%3A0x8a2a2c7fbd0b5e0b!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2sin!4v1697712345678!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
