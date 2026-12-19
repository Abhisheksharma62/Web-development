import StudentDetails from "../components/StudentDetails"
const Home =() => {
    return (
        <>
         <div>This is Home page</div>
        <StudentDetails Name="ABCD" Age="22"/>
<StudentDetails Name="FGHI" Age="23"/>
<StudentDetails Name="JKLM" Age="24"/>
        </>
       
       
    );
};
export default Home;