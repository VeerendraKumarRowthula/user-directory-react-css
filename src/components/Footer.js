import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} User Directory | Built with ❤️ using React.js</p>
    </footer>
  );
}

export default Footer;