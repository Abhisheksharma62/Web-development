function CourseDisplay({ selectedCourse }) {

  return (
    <div>
      <h2>Selected Course Details</h2>

      {selectedCourse ? (
        <h3>Your Course: {selectedCourse}</h3>
      ) : (
        <p>Please select a course first.</p>
      )}

    </div>
  );
}

export default CourseDisplay;