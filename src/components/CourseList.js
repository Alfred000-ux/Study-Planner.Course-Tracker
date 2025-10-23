import React from 'react';
import CourseItem from './CourseItem';

const CourseList = ({ courses, onMarkComplete }) => {
  return (
    <div className="course-list">
      {courses.map(course => (
        <CourseItem key={course.id} course={course} onMarkComplete={onMarkComplete} />
      ))}
    </div>
  );
};

export default CourseList;
