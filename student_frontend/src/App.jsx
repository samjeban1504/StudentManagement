import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";
import StudentList from "./components/StudentList";
function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<StudentList />} />
<Route path="/add" element={<AddStudent />} />
<Route path="/edit/:id" element={<EditStudent />} />
</Routes>
</BrowserRouter>
);
}

export default App;
