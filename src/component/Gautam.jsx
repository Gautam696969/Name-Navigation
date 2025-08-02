import React from 'react';

function Gautam() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center bg-white p-6 rounded-2xl shadow-lg max-w-sm">
        <img
          className="rounded-full h-48 w-48 mx-auto object-cover"
          src="https://woz-u.com/wp-content/uploads/2022/08/Front-End-Back-End-Development-Featured.jpg"
          alt="Gautam"
        />
        <h1 className="text-2xl font-bold mt-4">Hello, I am Gautam</h1>
        <p className="text-gray-600 mt-1">I am a Frontend Developer</p>

        <p className="text-gray-600 text-sm mt-4">
          I specialize in building modern, responsive, and user-friendly interfaces using React.js and Tailwind CSS. I love bringing design to life with pixel-perfect UIs and smooth UX.
          <br /><br />
          My skills include building SPAs, managing state with Context API or Redux, integrating REST APIs, and optimizing performance. I focus on clean code and scalable component structures.
          <br /><br />
          I enjoy learning new UI tools and keeping up with frontend trends. Whether it’s animations, reusable components, or performance tuning — I love everything about frontend engineering.
        </p>
      </div>
    </div>
  );
}

export default Gautam;
