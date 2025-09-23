const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-4 md:w-[1200px] mx-auto p-5 rounded-3xl">
      <div className="md:w-[1200px] mx-auto mt-5 text-white md:flex justify-between space-y-5 items-start gap-10">
        
        {/* Left Side */}
        <div>
          <div className="flex items-center gap-5 mb-2">
            {/* <img src="./images/logo.webp" alt="" /> */}
            <h1 className="font-bold text-xl">Peddy</h1>
          </div>
          <div className="space-y-2 text-sm text-gray-300">
           <p>We are a passionate team <br /> dedicated to providing the best <br /> services to our customers.</p>
          </div>
        </div>

        {/* Middle */}
        <div className="space-y-2 grid grid-rows-1">
          <h1 className="font-bold text-lg mb-2">Quick Links</h1>
          <a href="">Home</a>
          <a href="">Services</a>
          <a href="">About</a>
          <a href="">Contact</a>
        </div>

        {/* Right Side */}
        <div className="space-y-2">
          <h1 className="font-bold text-lg mb-2">Drop a Message</h1>
          <p>Subscribe to our newsletter for the <br /> latest updates.</p>
          <div className="flex items-center">
            <input
            type="text"
            placeholder="Enter your email"
            className="p-2 rounded text-white bg-slate-600"
          />
          
          </div>
          <button className="btn btn-active btn-accent mt-2">Subscribe</button>
        </div>
      </div>

      <p className="mt-5 text-gray-400 text-sm">
       @2024 Your Company All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
