import React, { useState } from 'react';
import AddCourse from './components/AddCourse';
import CourseList from './components/CourseList';
import FilterButtons from './components/FilterButtons';
import './App.css';

function App() {
  const [courses, setCourses] = useState([
    { id: 1, name: 'HTML', totalLessons: 10, completedLessons: 3 },
    { id: 2, name: 'CSS', totalLessons: 15, completedLessons: 5 },
    { id: 3, name: 'JavaScript', totalLessons: 20, completedLessons: 8 },
    { id: 4, name: 'React', totalLessons: 25, completedLessons: 10 },
  ]);
  const [filter, setFilter] = useState('all');

  const addCourse = (newCourse) => {
    setCourses([...courses, newCourse]);
  };

  const markLessonComplete = (courseId) => {
    setCourses(courses.map(course =>
      course.id === courseId && course.completedLessons < course.totalLessons
        ? { ...course, completedLessons: course.completedLessons + 1 }
        : course
    ));
  };

  const filteredCourses = courses.filter(course => {
    if (filter === 'completed') return course.completedLessons === course.totalLessons;
    if (filter === 'in-progress') return course.completedLessons < course.totalLessons;
    return true;
  });

  return (
    <div className="App">
      <h1>Frontend Developer Study Planner</h1>
      <AddCourse onAddCourse={addCourse} />
      <FilterButtons filter={filter} onFilterChange={setFilter} />
      <CourseList courses={filteredCourses} onMarkComplete={markLessonComplete} />
    </div>
  );
}

export default App;
