
// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function AddStudent() {

//     const navigate = useNavigate();

//     const [student, setStudent] = useState({
//         studentName: "",
//         email: "",
//         dob: "",
//         phone: "",
//         address: "",
//         course: "",
//         yearOfPassout: ""
//     });

//     const handleChange = (e) => {
//         setStudent({
//             ...student,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         await axios.post(
//             "http://localhost:8080/students",
//             student
//         );

//         navigate("/");
//     };

//     return (
//         <div className="page-container d-flex justify-content-center align-items-center">

//             <div className="student-card col-md-8">

//                 <h2 className="page-title text-center mb-4">
//                     Add Student
//                 </h2>

//                 <form onSubmit={handleSubmit}>

//                     <div className="row">

//                         <div className="col-md-6 mb-3">
//                             <input
//                                 type="text"
//                                 name="studentName"
//                                 placeholder="Student Name"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                         <div className="col-md-6 mb-3">
//                             <input
//                                 type="email"
//                                 name="email"
//                                 placeholder="Email"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                         <div className="col-md-6 mb-3">
//                             <input
//                                 type="date"
//                                 name="dob"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                         <div className="col-md-6 mb-3">
//                             <input
//                                 type="text"
//                                 name="phone"
//                                 placeholder="Phone"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                         <div className="col-md-12 mb-3">
//                             <textarea
//                                 name="address"
//                                 placeholder="Address"
//                                 rows="3"
//                                 className="form-control custom-textarea"
//                                 onChange={handleChange}
//                             ></textarea>
//                         </div>

//                         <div className="col-md-6 mb-3">
//                             <input
//                                 type="text"
//                                 name="course"
//                                 placeholder="Course"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                         <div className="col-md-6 mb-4">
//                             <input
//                                 type="text"
//                                 name="yearOfPassout"
//                                 placeholder="Year Of Passout"
//                                 className="form-control custom-input"
//                                 onChange={handleChange}
//                             />
//                         </div>

//                     </div>

//                     <div className="text-center">
//                         <button className="save-btn">
//                             Save Student
//                         </button>
//                     </div>

//                 </form>
//             </div>
//         </div>
//     );
// }

// export default AddStudent;

import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent() {
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        studentName: "",
        email: "",
        dob: "",
        phone: "",
        address: "",
        course: "",
        yearOfPassout: ""
    });

    // Error state to track validation issues
    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        // Basic required checks
        if (!student.studentName.trim()) tempErrors.studentName = "Name is required";
        
        // Email regex validation
        const emailRegex = /\S+@\S+\.\S+/;
        if (!student.email) {
            tempErrors.email = "Email is required";
        } else if (!emailRegex.test(student.email)) {
            tempErrors.email = "Email is invalid";
        }

        if (!student.dob) tempErrors.dob = "Date of birth is required";
        
        // Phone validation (10 digits)
        if (!student.phone) {
            tempErrors.phone = "Phone is required";
        } else if (!/^\d{10}$/.test(student.phone)) {
            tempErrors.phone = "Phone must be 10 digits";
        }

        if (!student.address.trim()) tempErrors.address = "Address is required";
        if (!student.course.trim()) tempErrors.course = "Course is required";
        if (!student.yearOfPassout) tempErrors.yearOfPassout = "Passout year is required";

        setErrors(tempErrors);
        // Returns true if errors object is empty
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
        // Clear error as user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (validate()) {
            try {
                await axios.post("http://localhost:8080/students", student);
                navigate("/");
            } catch (err) {
                console.error("Submission failed", err);
            }
        }
    };

    return (
        <div className="page-container d-flex justify-content-center align-items-center">
            <div className="student-card col-md-8">
                <h2 className="page-title text-center mb-4">Add Student</h2>
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="studentName"
                                placeholder="Student Name"
                                className={`form-control custom-input ${errors.studentName ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.studentName}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.email}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="date"
                                name="dob"
                                className={`form-control custom-input ${errors.dob ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.dob}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                className={`form-control custom-input ${errors.phone ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.phone}</div>
                        </div>

                        <div className="col-md-12 mb-3">
                            <textarea
                                name="address"
                                placeholder="Address"
                                rows="3"
                                className={`form-control custom-textarea ${errors.address ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            ></textarea>
                            <div className="invalid-feedback">{errors.address}</div>
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="course"
                                placeholder="Course"
                                className={`form-control custom-input ${errors.course ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.course}</div>
                        </div>

                        <div className="col-md-6 mb-4">
                            <input
                                type="text"
                                name="yearOfPassout"
                                placeholder="Year Of Passout"
                                className={`form-control custom-input ${errors.yearOfPassout ? 'is-invalid' : ''}`}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.yearOfPassout}</div>
                        </div>
                    </div>

                    <div className="text-center">
                        <button className="save-btn" type="submit">Save Student</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddStudent;
