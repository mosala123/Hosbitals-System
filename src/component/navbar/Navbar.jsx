import React, { useState, useEffect } from 'react';
import imagelogo from "../../../public/images/logo.png";
import { FaPhoneAlt } from 'react-icons/fa';
import { FaAngleRight } from "react-icons/fa6";
import { Link, useLocation } from 'react-router-dom';
import { IoChevronDown } from "react-icons/io5";
import { RiCloseFill, RiCloseLargeFill, RiMenu2Line, RiMenuLine } from "react-icons/ri";

import './Navbar.css';

const Navbar = () => {
  const [openNavbar, setOpenNavbar] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpenNavbar(false);
    setOpenDropdown(null);
  }, [location]);

  const toggleNavbar = () => {
    setOpenNavbar(!openNavbar);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(prev => (prev === name ? null : name));
  };

  const closeAll = () => {
    setOpenNavbar(false);
    setOpenDropdown(null);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar-custom ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container-fluid">
        <div className="row w-100 align-items-center gx-3">
          {/* Logo - يأخذ col-6 على الموبايل وcol-auto على الشاشات الكبيرة */}
          <div className="col-6 col-lg-auto">
            <Link className="navbar-brand-custom" to="/" onClick={closeAll}>
              <img src={imagelogo} alt="Hospital Logo" className="logo-img" />
            </Link>
          </div>

          {/* Navigation Links - مخفي على الموبايل وظاهر على اللابتوب */}
          <div className="col-lg d-none d-lg-block">
            <div className="navbar-menu-desktop">
              <ul className="navbar-nav-custom">
                <li className="nav-item-custom">
                  <Link
                    className={`nav-link-custom ${isActive('/Home') ? 'active' : ''}`}
                    to="/Home"
                  >
                    Home
                  </Link>
                </li>

                {/* Pages Dropdown */}
                <li className="nav-item-custom dropdown-custom">
                  <button
                    className={`nav-link-custom dropdown-toggle-custom ${openDropdown === 'pages' ? 'active' : ''}`}
                    onClick={() => toggleDropdown('pages')}
                  >
                    Pages
                    <IoChevronDown className={`dropdown-icon ${openDropdown === 'pages' ? 'rotate' : ''}`} />
                  </button>

                  <div className={`dropdown-menu-custom ${openDropdown === 'pages' ? 'show' : ''}`}>
                    <Link to="/AboutUsAll" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">📄</span>
                      About Us
                    </Link>
                    <Link to="/TeamUs" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">👥</span>
                      Our Team
                    </Link>
                    <Link to="/Question" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">❓</span>
                      FAQ's
                    </Link>
                  </div>
                </li>

                {/* Services Dropdown */}
                <li className="nav-item-custom dropdown-custom">
                  <button
                    className={`nav-link-custom dropdown-toggle-custom ${openDropdown === 'services' ? 'active' : ''}`}
                    onClick={() => toggleDropdown('services')}
                  >
                    Services
                    <IoChevronDown className={`dropdown-icon ${openDropdown === 'services' ? 'rotate' : ''}`} />
                  </button>

                  <div className={`dropdown-menu-custom ${openDropdown === 'services' ? 'show' : ''}`}>
                    <Link to="/services/cardiology" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">❤️</span>
                      Cardiology
                    </Link>
                    <Link to="/services/neurology" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">🧠</span>
                      Neurology
                    </Link>
                    <Link to="/services/pediatrics" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">👶</span>
                      Pediatrics
                    </Link>
                    <Link to="/services/orthopedics" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">🦴</span>
                      Orthopedics
                    </Link>
                  </div>
                </li>

                {/* Blog Dropdown */}
                <li className="nav-item-custom dropdown-custom">
                  <button
                    className={`nav-link-custom dropdown-toggle-custom ${openDropdown === 'blog' ? 'active' : ''}`}
                    onClick={() => toggleDropdown('blog')}
                  >
                    Blog
                    <IoChevronDown className={`dropdown-icon ${openDropdown === 'blog' ? 'rotate' : ''}`} />
                  </button>

                  <div className={`dropdown-menu-custom ${openDropdown === 'blog' ? 'show' : ''}`}>
                    <Link to="/blog/latest" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">📰</span>
                      Latest Posts
                    </Link>
                    <Link to="/blog/health-tips" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">💡</span>
                      Health Tips
                    </Link>
                    <Link to="/blog/medical-news" className="dropdown-item-custom">
                      <span className="dropdown-icon-wrapper">🏥</span>
                      Medical News
                    </Link>
                  </div>
                </li>

                <li className="nav-item-custom">
                  <Link
                    className={`nav-link-custom ${isActive('/Contact') ? 'active' : ''}`}
                    to="/Contact"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Actions - مخفي على الموبايل */}
          <div className="col-lg-auto d-none d-lg-flex">
            <div className="navbar-actions">
              <div className="phone-contact">
                <div className="phone-icon">
                  <FaPhoneAlt />
                </div>
                <div className="phone-info">
                  <span className="phone-label">Call Us</span>
                  <a href="tel:+0123456789" className="phone-number">+012 345 6789</a>
                </div>
              </div>

              <Link to="/Contact" className="appointment-btn">
                Book Appointment
                <FaAngleRight className="btn-icon" />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle - ظاهر فقط على الموبايل */}
          <div className="col-6 d-lg-none text-end">
            <button
              className="navbar-toggler-custom"
              onClick={toggleNavbar}
              aria-label="Toggle navigation"
            >
              {openNavbar ? <RiCloseLargeFill  /> : <RiMenu2Line />}☰

            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div className={`navbar-menu-mobile ${openNavbar ? 'navbar-menu-open' : ''}`}>
        <div className="navbar-menu-header">
          <img src={imagelogo} alt="Logo" className="logo-img-mobile" />
          <button className="close-btn text-white " onClick={closeAll}>
            <RiCloseFill className="text-light" /> X
          </button>
        </div>

        <ul className="navbar-nav-mobile">
          <li className="nav-item-mobile">
            <Link
              className={`nav-link-mobile ${isActive('/Home') ? 'active' : ''}`}
              to="/Home"
              onClick={closeAll}
            >
              Home
            </Link>
          </li>

          {/* Pages Dropdown Mobile */}
          <li className="nav-item-mobile">
            <button
              className={`nav-link-mobile dropdown-toggle-mobile ${openDropdown === 'pages' ? 'active' : ''}`}
              onClick={() => toggleDropdown('pages')}
            >
              Pages
              <IoChevronDown className={`dropdown-icon ${openDropdown === 'pages' ? 'rotate' : ''}`} />
            </button>
            <div className={`dropdown-menu-mobile ${openDropdown === 'pages' ? 'show' : ''}`}>
              <Link to="/AboutUsAll" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">📄</span>
                About Us
              </Link>
              <Link to="/TeamUs" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">👥</span>
                Our Team
              </Link>
              <Link to="/Question" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">❓</span>
                FAQ's
              </Link>
            </div>
          </li>

          {/* Services Dropdown Mobile */}
          <li className="nav-item-mobile">
            <button
              className={`nav-link-mobile dropdown-toggle-mobile ${openDropdown === 'services' ? 'active' : ''}`}
              onClick={() => toggleDropdown('services')}
            >
              Services
              <IoChevronDown className={`dropdown-icon ${openDropdown === 'services' ? 'rotate' : ''}`} />
            </button>
            <div className={`dropdown-menu-mobile ${openDropdown === 'services' ? 'show' : ''}`}>
              <Link to="/services/cardiology" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">❤️</span>
                Cardiology
              </Link>
              <Link to="/services/neurology" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">🧠</span>
                Neurology
              </Link>
              <Link to="/services/pediatrics" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">👶</span>
                Pediatrics
              </Link>
              <Link to="/services/orthopedics" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">🦴</span>
                Orthopedics
              </Link>
            </div>
          </li>

          {/* Blog Dropdown Mobile */}
          <li className="nav-item-mobile">
            <button
              className={`nav-link-mobile dropdown-toggle-mobile ${openDropdown === 'blog' ? 'active' : ''}`}
              onClick={() => toggleDropdown('blog')}
            >
              Blog
              <IoChevronDown className={`dropdown-icon ${openDropdown === 'blog' ? 'rotate' : ''}`} />
            </button>
            <div className={`dropdown-menu-mobile ${openDropdown === 'blog' ? 'show' : ''}`}>
              <Link to="/blog/latest" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">📰</span>
                Latest Posts
              </Link>
              <Link to="/blog/health-tips" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">💡</span>
                Health Tips
              </Link>
              <Link to="/blog/medical-news" className="dropdown-item-mobile" onClick={closeAll}>
                <span className="dropdown-icon-wrapper">🏥</span>
                Medical News
              </Link>
            </div>
          </li>

          <li className="nav-item-mobile">
            <Link
              className={`nav-link-mobile ${isActive('/Contact') ? 'active' : ''}`}
              to="/Contact"
              onClick={closeAll}
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Mobile Contact Footer */}
        <div className="navbar-mobile-footer">
          <div className="mobile-phone-info">
            <FaPhoneAlt className="mobile-phone-icon" />
            <span>+012 345 6789</span>
          </div>
          <Link to="/Contact" className="mobile-contact-btn  " onClick={closeAll}>
            Book Appointment
            <FaAngleRight />
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {openNavbar && <div className="navbar-overlay" onClick={closeAll}></div>}
    </nav>
  );
};

export default Navbar;