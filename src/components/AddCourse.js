import React, { useState } from 'react';

const AddCourse = ({ onAddCourse }) => {
  const [courseName, setCourseName] = useState('');
  const [totalLessons, setTotalLessons] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (courseName && totalLessons > 0) {
      onAddCourse({
        id: Date.now(),
        name: courseName,
        totalLessons: parseInt(totalLessons),
        completedLessons: 0,
      });
      setCourseName('');
      setTotalLessons('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-course">
      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Total Lessons"
        value={totalLessons}
        onChange={(e) => setTotalLessons(e.target.value)}
        min="1"
        required
      />
      <button type="submit">Add Course</button>
    </form>
  );
};

export default AddCourse;
