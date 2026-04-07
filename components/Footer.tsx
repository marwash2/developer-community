import React from "react";

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-6 py-4 text-sm text-gray-600">
        <p className="text-center text-sm text-gray-500 py-4">
          &copy; {new Date().getFullYear()} DevCommunity. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
