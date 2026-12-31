function CourseSelector({ selectedCourse, setSelectedCourse }) {

  return (
    <div>
      <h2>Select Your Course</h2>

      <select
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
      >

        <option value="">Select Course</option>

        <option value="React Fundamentals">
          React Fundamentals
        </option>

        <option value="JavaScript Programming">
          JavaScript Programming
        </option>

        <option value="Web Development Basics">
          Web Development Basics
        </option>

      </select>

    </div>
  );
}

export default CourseSelector;
















