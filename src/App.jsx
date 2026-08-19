import React, { useState } from "react";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full overflow-hidden">

      {/* =====================================================
          TOP BAR
      ===================================================== */}
      <div className="bg-black min-h-[60px] sm:min-h-[70px] lg:h-[83px] flex items-center px-4 sm:px-8 lg:px-16">

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">

          <a
            href="#"
            className="text-white text-sm sm:text-base no-underline"
          >
            <i className="fa-solid fa-phone text-[#ff8a1d] mr-2"></i>
            Call: +1234567890
          </a>

          <a
            href="#"
            className="text-white text-sm sm:text-base no-underline"
          >
            <i className="fa-solid fa-envelope text-[#ff8a1d] mr-2"></i>
            Email: email@domain.com
          </a>

        </div>

      </div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <nav className="bg-[#8bd7e2] px-4 sm:px-8 lg:px-16">

        {/* Navbar main row */}
        <div className="h-[80px] sm:h-[90px] lg:h-[110px] flex items-center justify-between">

          {/* Logo */}
          <div>
            <a
              href="#home"
              className="text-2xl sm:text-3xl font-bold text-black no-underline"
            >
              INANCE
            </a>
          </div>


          {/* =================================================
              DESKTOP NAVIGATION
              Visible only at lg and above
          ================================================= */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-14">

            <a
              href="#home"
              className="text-black hover:text-blue-600 transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-black hover:text-blue-600 transition"
            >
              About
            </a>

            <a
              href="#services"
              className="text-black hover:text-blue-600 transition"
            >
              Services
            </a>

            <a
              href="#contact"
              className="text-black hover:text-blue-600 transition"
            >
              Contact Us
            </a>

          </div>


          {/* =================================================
              MOBILE + TABLET MENU BUTTON
              Visible below lg
          ================================================= */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl sm:text-3xl text-[#17a2b8] focus:outline-none"
            aria-label="Toggle menu"
          >
            <i
              className={
                menuOpen
                  ? "fa-solid fa-xmark"
                  : "fa-solid fa-bars"
              }
            ></i>
          </button>

        </div>


        {/* =================================================
            MOBILE + TABLET MENU
        ================================================= */}
        {menuOpen && (
          <div className="lg:hidden bg-white rounded-lg shadow-lg mb-4">

            <div className="flex flex-col py-3">

              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-3 text-black font-medium hover:bg-[#8bd7e2] transition"
              >
                Home
              </a>

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-3 text-black font-medium hover:bg-[#8bd7e2] transition"
              >
                About
              </a>

              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-3 text-black font-medium hover:bg-[#8bd7e2] transition"
              >
                Services
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-3 text-black font-medium hover:bg-[#8bd7e2] transition"
              >
                Contact Us
              </a>

            </div>

          </div>
        )}

      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}
      <section
        id="home"
        className="bg-[#8bd7e2] min-h-[650px] lg:min-h-[550px] flex items-center"
      >

        <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

          {/* Hero Text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">

            <h1 className="text-blue-600 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Repair and
              <br />
              Maintenance
              <br />
              Services
            </h1>

            <p className="text-gray-800 text-base leading-7 max-w-xl mx-auto lg:mx-0 mb-8">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Qui harum voluptatem adipisci. Quos molestiae saepe dicta
              nobis pariatur, tempora iusto, ad possimus soluta hic
              praesentium mollitia consequatur beatae, aspernatur culpa.
            </p>

            <a href="#contact">

              <button
                type="button"
                className="bg-[#ff8a1d] text-white px-7 py-3 text-lg font-semibold border-2 border-[#ff8a1d] hover:bg-transparent hover:text-[#ff8a1d] transition"
              >
                CONTACT US
              </button>

            </a>

          </div>


          {/* Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center">

            <img
              src="/images/man.png"
              alt="Repair technician"
              className="w-[230px] sm:w-[320px] md:w-[380px] lg:w-[450px] object-contain"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          THREE SERVICE CARDS
      ===================================================== */}
      <section className="bg-[#8bd7e2] lg:bg-white px-6 sm:px-10 lg:px-10">

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative lg:-top-20">

          {/* Repair */}
          <div className="h-[220px] bg-white shadow-md flex flex-col justify-center items-center text-blue-600 text-xl hover:bg-[#ff8a1d] hover:text-white transition">

            <i className="fa-solid fa-wrench text-4xl text-[#17a2b8] mb-5"></i>

            <span>REPAIR</span>

          </div>


          {/* Improve */}
          <div className="h-[220px] bg-[#ff8a1d] shadow-md flex flex-col justify-center items-center text-white text-xl">

            <i className="fa-solid fa-sheet-plastic text-4xl mb-5"></i>

            <h3>IMPROVE</h3>

          </div>


          {/* Maintain */}
          <div className="h-[220px] bg-white shadow-md flex flex-col justify-center items-center text-blue-600 text-xl hover:bg-[#ff8a1d] hover:text-white transition">

            <i className="fa-solid fa-house text-4xl text-[#17a2b8] mb-5"></i>

            <span>MAINTAIN</span>

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}
      <section
        id="about"
        className="py-20 px-6 sm:px-10 lg:px-12"
      >

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">

          {/* About Text */}
          <div className="w-full lg:w-1/2">

            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              ABOUT US
            </h2>

            <p className="text-gray-700 leading-7 mb-8">
              There are many variations of passages of Lorem Ipsum
              available, but the majority have suffered alteration in
              some form, by injected humour, or randomised. There are
              many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form,
              by injected humour, or randomised.
            </p>

            <a href="#">

              <button
                type="button"
                className="bg-blue-600 text-white px-7 py-3 text-lg border-2 border-blue-600 hover:bg-white hover:text-blue-600 transition"
              >
                READ MORE
              </button>

            </a>

          </div>


          {/* About Image */}
          <div className="w-full lg:w-1/2">

            <img
              src="/images/about-img.jpg"
              alt="About us"
              className="w-full rounded-lg"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          PROFESSIONAL SERVICES
      ===================================================== */}
      <section className="bg-[#8bd7e2] py-20 px-6 sm:px-10 lg:px-12">

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">

          {/* Image */}
          <div className="w-full lg:w-1/2">

            <img
              src="/images/professional-img.png"
              alt="Professional home services"
              className="w-full"
            />

          </div>


          {/* Text */}
          <div className="w-full lg:w-1/2">

            <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-6">

              WE PROVIDE PROFESSIONAL
              <br />

              HOME SERVICES

            </h2>

            <p className="text-gray-800 leading-7 mb-8">
              Randomised words which don't look even slightly believable.
              If you are going to use a passage of Lorem Ipsum, you need
              to be sure there isn't anything embarrassing hidden in the
              middle of text. All randomised words which don't look even
              slightly.
            </p>

            <a href="#">

              <button
                type="button"
                className="bg-[#ff8a1d] text-white px-7 py-3 text-lg border-2 border-[#ff8a1d] hover:bg-transparent hover:text-[#ff8a1d] transition"
              >
                READ MORE
              </button>

            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}
      <section
        id="services"
        className="py-20 px-6 sm:px-10"
      >

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
          OUR SERVICES
        </h2>


        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Maintenance */}
          <div className="bg-[#eff3f3] min-h-[230px] p-8 flex flex-col justify-center items-center text-center hover:bg-[#ff8a1d] hover:text-white transition">

            <i className="fa-solid fa-screwdriver-wrench text-5xl mb-6"></i>

            <h3 className="text-2xl font-semibold mb-4">
              Maintenance
            </h3>

            <p>
              When looking at its layout. The point of using Lorem Ipsum
              is that it has a more-or-less normal.
            </p>

          </div>


          {/* Electrical */}
          <div className="bg-[#eff3f3] min-h-[230px] p-8 flex flex-col justify-center items-center text-center hover:bg-[#ff8a1d] hover:text-white transition">

            <i className="fa-solid fa-plug text-5xl mb-6"></i>

            <h3 className="text-2xl font-semibold mb-4">
              Electrical
            </h3>

            <p>
              When looking at its layout. The point of using Lorem Ipsum
              is that it has a more-or-less normal.
            </p>

          </div>


          {/* Plumbing */}
          <div className="bg-[#eff3f3] min-h-[230px] p-8 flex flex-col justify-center items-center text-center hover:bg-[#ff8a1d] hover:text-white transition">

            <i className="fa-solid fa-bath text-5xl mb-6"></i>

            <h3 className="text-2xl font-semibold mb-4">
              Plumbing
            </h3>

            <p>
              When looking at its layout. The point of using Lorem Ipsum
              is that it has a more-or-less normal.
            </p>

          </div>

        </div>


        {/* View More */}
        <div className="flex justify-center mt-10">

          <button
            type="button"
            className="bg-blue-600 text-white px-7 py-3 text-lg border-2 border-blue-600 hover:bg-white hover:text-blue-600 transition"
          >
            VIEW MORE
          </button>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}
      <section
        id="contact"
        className="py-20 px-6 sm:px-10 lg:px-12"
      >

        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            CONTACT US
          </h2>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Form */}
            <form className="flex flex-col gap-5">

              <input
                type="text"
                placeholder="Name"
                className="w-full h-12 border border-gray-300 px-4 outline-none focus:border-blue-600"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full h-12 border border-gray-300 px-4 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full h-12 border border-gray-300 px-4 outline-none focus:border-blue-600"
              />

              <textarea
                placeholder="Message"
                rows="5"
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
              ></textarea>

              <button
                type="submit"
                className="w-fit bg-blue-600 text-white px-8 py-3 text-lg border-2 border-blue-600 hover:bg-white hover:text-blue-600 transition"
              >
                SEND
              </button>

            </form>


            {/* Google Map */}
            <div className="w-full">

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31432.856633255502!2d76.32970655!3d10.0080133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1734451936492!5m2!1sen!2sin"
                className="w-full h-[350px] sm:h-[400px] lg:h-[450px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="bg-[#0a0f43] text-white py-16 px-6 sm:px-10">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-8">
            GET IN TOUCH
          </h2>

          <hr className="border-gray-500 mb-12" />


          {/* Footer Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Location */}
            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-blue-600 flex items-center justify-center">

                <i className="fa-solid fa-location-dot text-3xl sm:text-4xl"></i>

              </div>

              <p className="mt-5">
                Lorem Ipsum is simply dummy text
              </p>

            </div>


            {/* Phone */}
            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-blue-600 flex items-center justify-center">

                <i className="fa-solid fa-phone text-3xl sm:text-4xl"></i>

              </div>

              <p className="mt-5">
                +02 1234567890
              </p>

            </div>


            {/* Email */}
            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-blue-600 flex items-center justify-center">

                <i className="fa-solid fa-envelope text-3xl sm:text-4xl"></i>

              </div>

              <p className="mt-5">
                mail@domain.com
              </p>

            </div>

          </div>


          {/* Social Media */}
          <div className="mt-16 text-center">

            <h3 className="text-2xl font-semibold mb-6">
              FOLLOW US
            </h3>

            <div className="flex justify-center gap-7 text-2xl">

              <a
                href="#"
                className="hover:text-[#ff8a1d] transition"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="#"
                className="hover:text-[#ff8a1d] transition"
              >
                <i className="fa-brands fa-twitter"></i>
              </a>

              <a
                href="#"
                className="hover:text-[#ff8a1d] transition"
              >
                <i className="fa-brands fa-youtube"></i>
              </a>

              <a
                href="#"
                className="hover:text-[#ff8a1d] transition"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

            </div>

          </div>


          <hr className="border-gray-500 my-10" />


          {/* Copyright */}
          <div className="text-center text-sm sm:text-base">
            © 2024 All Rights Reserved. By HTML Design
          </div>

        </div>

      </footer>

    </div>
  );
};

export default App;