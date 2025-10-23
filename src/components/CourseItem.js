import React from 'react';

const CourseItem = ({ course, onMarkComplete }) => {
  const progress = Math.round((course.completedLessons / course.totalLessons) * 100);

  return (
    <div className="course-item">
      <h3>{course.name}</h3>
      <p>Progress: {course.completedLessons}/{course.totalLessons} lessons ({progress}%)</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      {course.completedLessons < course.totalLessons && (
        <button onClick={() => onMarkComplete(course.id)}>Mark Lesson Complete</button>
      )}
      {course.completedLessons === course.totalLessons && (
        <span className="completed">Completed!</span>
      )}
    </div>
  );
};

export default CourseItem;
