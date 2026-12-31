import { useState } from "react";
import CourseSelector from "./component/CourseSelector";
import CourseDisplay from "./component/CourseDisplay";



function App() {

  const [selectedCourse, setSelectedCourse] = useState("");

  return (
    <div>
      <h1>Course Selection Panel</h1>

      <CourseSelector
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
      />

      <CourseDisplay
        selectedCourse={selectedCourse}
      />

    </div>
  );
}

export default App;