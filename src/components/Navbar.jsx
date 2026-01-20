import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCode } from "@fortawesome/free-solid-svg-icons";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const socialLinks = [
    {
      id: "linkedin",
      icon: faLinkedin,
      url: "https://www.linkedin.com/in/achintya1800/",
      color: "hover:text-[#0077B5]"
    },
    {
      id: "github",
      icon: faGithub,
      url: "https://github.com/Achintya1800",
      color: "hover:text-white"
    },
    {
      id: "leetcode",
      icon: faCode,
      url: "https://leetcode.com/u/LASVMeqLC7/",
      color: "hover:text-[#FFA116]"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt='logo' className='w-9 h-9 object-contain' />
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            Achintya &nbsp;
            <span className='sm:block hidden'> | Aspiring Software Developer</span>
          </p>
        </Link>

        <div className='flex items-center gap-6'>
          {/* Social Media Icons - Desktop */}
          <div className='hidden sm:flex items-center gap-4'>
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target='_blank'
                rel='noopener noreferrer'
                className={`w-10 h-10 rounded-full bg-tertiary flex items-center justify-center text-secondary transition-all duration-300 ${social.color} hover:scale-110 hover:shadow-lg hover:shadow-white/20`}
              >
                <FontAwesomeIcon icon={social.icon} className='text-lg' />
              </a>
            ))}
          </div>

          <ul className='list-none hidden sm:flex flex-row gap-10'>
            {navLinks.map((nav) => (
              <li
                key={nav.id}
                className={`${
                  active === nav.title ? "text-white" : "text-secondary"
                } hover:text-white text-[18px] font-medium cursor-pointer`}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain'
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {/* Social Media Icons - Mobile */}
              <div className='flex flex-row gap-4 mb-2'>
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`w-10 h-10 rounded-full bg-tertiary flex items-center justify-center text-secondary transition-all duration-300 ${social.color} hover:scale-110`}
                    onClick={() => setToggle(!toggle)}
                  >
                    <FontAwesomeIcon icon={social.icon} className='text-lg' />
                  </a>
                ))}
              </div>

              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
