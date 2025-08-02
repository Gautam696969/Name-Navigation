import React from 'react';

function Asu() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center bg-white p-6 rounded-2xl shadow-lg max-w-sm">
        <img
          className="rounded-full h-48 w-48 mx-auto object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaxG4eLbDBbYDuUl2RN8NluAv6_lVtagfwIm5yUEk8TzpddmV70MA8J94M6TpkVanPgIw&usqp=CAU"
          alt="FullStack"
        />
        <h1 className="text-2xl font-bold mt-4">Hello, I am Ashu</h1>
        <p className="text-gray-600">And I am a Full Stack Engineer</p>
        <p className="text-gray-600">And I am a Backend Engineer who specializes in building robust, scalable, and secure server-side applications. I focus on designing efficient APIs, managing databases, and ensuring smooth communication between the frontend and backend systems.
          My expertise includes working with technologies like Node.js, Express, MongoDB, MySQL, and RESTful APIs. I also have experience with authentication systems, file handling, and third-party integrations.
          I enjoy solving real-world problems through clean architecture and efficient logic. Writing reusable code, following best practices, and maintaining performance are key parts of my development workflow.
          As someone who’s constantly learning, I keep up with new tools and backend frameworks to deliver optimized and reliable backend services.
        </p>
      </div>
    </div>
  );
}

export default Asu;
