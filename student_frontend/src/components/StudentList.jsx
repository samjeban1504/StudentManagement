
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// function StudentList() {

//     const [students, setStudents] = useState([]);

//     useEffect(() => {
//         getAllStudents();
//     }, []);

//     const getAllStudents = async () => {

//         const response = await axios.get(
//             "http://localhost:8080/students"
//         );

//         setStudents(response.data);
//     };

//     const deleteStudent = async (id) => {

//         await axios.delete(
//             `http://localhost:8080/students/${id}`
//         );

//         getAllStudents();
//     };

//     return (
//         <div className="page-container">

//             <div className="table-card">

//                 <div className="d-flex justify-content-between align-items-center mb-4">

//                     <h2 className="page-title">
//                         Student List
//                     </h2>

//                     <Link
//                         to="/add"
//                         className="btn btn-success action-btn"
//                     >
//                         Add Student
//                     </Link>

//                 </div>

//                 <div className="table-responsive">

//                     <table className="table table-bordered custom-table align-middle">

//                         <thead>
//                             <tr>
//                                 <th>ID</th>
//                                 <th>Name</th>
//                                 <th>Email</th>
//                                 <th>DOB</th>
//                                 <th>Phone</th>
//                                 <th>Address</th>
//                                 <th>Course</th>
//                                 <th>Passout</th>
//                                 <th>Actions</th>
//                             </tr>
//                         </thead>

//                         <tbody>

//                             {
//                                 students.map((s) => (

//                                     <tr key={s.id}>

//                                         <td>{s.id}</td>
//                                         <td>{s.studentName}</td>
//                                         <td>{s.email}</td>
//                                         <td>{s.dob}</td>
//                                         <td>{s.phone}</td>
//                                         <td>{s.address}</td>
//                                         <td>{s.course}</td>
//                                         <td>{s.yearOfPassout}</td>

//                                         <td>

//                                             <Link
//                                                 to={`/edit/${s.id}`}
//                                                 className="btn btn-warning me-2 action-btn"
//                                             >
//                                                 Edit
//                                             </Link>

//                                             <button
//                                                 className="btn btn-danger action-btn"
//                                                 onClick={() => deleteStudent(s.id)}
//                                             >
//                                                 Delete
//                                             </button>

//                                         </td>
//                                     </tr>
//                                 ))
//                             }

//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default StudentList;


import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; // For animations

function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAllStudents();
    }, []);

    const getAllStudents = async () => {
        setLoading(true);
        const response = await axios.get("http://localhost:8080/students");
        setStudents(response.data);
        setLoading(false);
    };

    const deleteStudent = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            await axios.delete(`http://localhost:8080/students/${id}`);
            getAllStudents();
        }
    };

    // --- Analytics Logic ---
    const totalStudents = students.length;
    const courses = [...new Set(students.map(s => s.course))].length;
    const recentPassouts = students.filter(s => parseInt(s.yearOfPassout) >= 2024).length;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="page-container"
        >
            {/* Analytics Dashboard Section */}
            <div className="row mb-4">
                {[
                    { label: "Total Enrollment", value: totalStudents, color: "#2563eb", icon: "🎓" },
                    { label: "Active Courses", value: courses, color: "#7c3aed", icon: "📚" },
                    { label: "Recent Graduates", value: recentPassouts, color: "#059669", icon: "🌟" }
                ].map((stat, idx) => (
                    <motion.div 
                        key={idx} 
                        whileHover={{ scale: 1.05 }}
                        className="col-md-4 mb-3"
                    >
                        <div className="stat-card" style={{ borderLeft: `5px solid ${stat.color}` }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-1">{stat.label}</p>
                                    <h3 className="fw-bold">{stat.value}</h3>
                                </div>
                                <span style={{ fontSize: '2rem' }}>{stat.icon}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="table-card">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="page-title">Student Directory</h2>
                    <Link to="/add" className="btn btn-primary action-btn shadow-sm px-4">
                        + New Student
                    </Link>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover custom-table align-middle">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Course</th>
                                <th>Email</th>
                                <th>Passout</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {students.map((s, index) => (
                                    <motion.tr 
                                        key={s.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                    >
                                        <td><strong>{s.studentName}</strong></td>
                                        <td><span className="badge bg-light text-primary border">{s.course}</span></td>
                                        <td>{s.email}</td>
                                        <td>{s.yearOfPassout}</td>
                                        <td className="text-center">
                                            <Link to={`/edit/${s.id}`} className="btn btn-sm btn-outline-warning me-2">Edit</Link>
                                            <button onClick={() => deleteStudent(s.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
}

export default StudentList;
