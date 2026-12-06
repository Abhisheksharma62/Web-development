  
        let feePerStudent = 5000;
        let enrolledStudents = 50;

        
        console.log("Fee per student:", feePerStudent);
        console.log("Enrolled students:", enrolledStudents);

        function calculateTotalFee(fee, students) {

            
            if (fee < 0 || students < 0) {
                throw new Error("Fee or student count cannot be negative.");
            }

            let totalFee = fee * students;

            return totalFee;
        }

        
        try {

            let result = calculateTotalFee(
                feePerStudent,
                enrolledStudents
            );

            console.log("Total Fee:", result);

        } catch (error) {

            console.error("Error Name:", error.name);
            console.error("Error Message:", error.message);

        }
