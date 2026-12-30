import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  const socialLinks = [
    {
      id: 1,
      child: <FaLinkedin size={24} />,
      href: 'https://www.linkedin.com/in/abdulfetah-jemal-b1a407240',
    },
    {
      id: 2,
      child: <FaGithub size={24} />,
      href: 'https://github.com/abduu2a',
    },
  ];

  const navLinks = [
    { id: 1, link: 'home' },
    { id: 2, link: 'about' },
    { id: 3, link: 'skills' },
    { id: 4, link: 'projects' },
    { id: 5, link: 'contact' },
  ];

  return (
    <footer className="bg-background-secondary text-text py-12 border-t border-white/5">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Abdulfetah Jemal
            </h3>
            <p className="text-text-muted mt-1">Full-Stack Software Engineer</p>
          </div>

          <div className="flex space-x-6">
            {socialLinks.map(({ id, child, href }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors duration-300"
                title={id === 1 ? 'LinkedIn' : 'GitHub'}
              >
                {child}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <nav className="mb-4 md:mb-0">
            <ul className="flex flex-wrap justify-center md:justify-start gap-6">
              {navLinks.map(({ id, link }) => (
                <li key={id}>
                  <Link
                    to={link}
                    smooth
                    duration={500}
                    className="text-text-muted hover:text-primary transition-colors duration-200 capitalize text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-center md:text-right">
            <p className="text-text-muted text-sm">
              © {new Date().getFullYear()} Abdulfetah Jemal. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
