
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {

    const { id } = useParams();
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

    useEffect(() => {
        getStudentById();
    }, []);

    const getStudentById = async () => {

        const response = await axios.get(
            `http://localhost:8080/students/${id}`
        );

        setStudent(response.data);
    };

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await axios.put(
            `http://localhost:8080/students/${id}`,
            student
        );

        navigate("/");
    };

    return (
        <div className="page-container d-flex justify-content-center align-items-center">

            <div className="student-card col-md-8">

                <h2 className="page-title text-center mb-4">
                    Edit Student
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="studentName"
                                value={student.studentName}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="email"
                                name="email"
                                value={student.email}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="date"
                                name="dob"
                                value={student.dob}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="phone"
                                value={student.phone}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <textarea
                        name="address"
                        value={student.address}
                        rows="3"
                        className="form-control custom-textarea mb-3"
                        onChange={handleChange}
                    ></textarea>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <input
                                type="text"
                                name="course"
                                value={student.course}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-4">
                            <input
                                type="text"
                                name="yearOfPassout"
                                value={student.yearOfPassout}
                                className="form-control custom-input"
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <div className="text-center">
                        <button className="save-btn">
                            Update Student
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditStudent;
