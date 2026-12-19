

const StudentDetails = (StudentData) => {
    return (
        <>
            <div className="border rounded p-2">
                <div className="font-bold">Student Details</div>

                <p>
                    <span className="font-bold">Name: </span>
                    <span>{StudentData.Name}</span>
                </p>

                <p>
                    <span className="font-bold">Age: </span>
                    <span>{StudentData.Age}</span>
                </p>
            </div>
        </>
    );
};

export default StudentDetails;
