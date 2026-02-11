import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white py-4 mt-10  w-full">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">

        <div className='logo font-bold text-2xl'>  
            <span className='text-green-700'>&lt;</span>
            <span>pass</span>
            <span className='text-green-700'>OP/&gt;

            </span>
        </div>
        
        {/* Left side */}
        <p className="text-sm">
          © {new Date().getFullYear()} passOP. All rights reserved.
        </p>

        {/* Right side */}
        <div className="flex items-center gap-3 mt-2 md:mt-0">
          <span className="text-sm">Made with ❤️ by Rahul</span>
          
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 transition-transform"
          >
            <img
              className="w-6 invert"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
            />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
