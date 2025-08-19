import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import Menu from "./components/Menu/Menu";
import Home from "./components/Home/Home";
import Course from "./components/Course";
import CourseForm from "./components/CourseForm";
import AllCourses from "./components/AllCourses";
import './App.css'

function App() {
  return (
    <Router>
      <div className="app-container">
        <Container fluid className="h-100">
          <Row className="h-100 g-0">
            <Col md={4} className="sidebar">
              <Menu />
            </Col>

            <Col md={8} className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/courses" element={<AllCourses/>} />
                <Route path="/addCourses" element={<CourseForm />} />
              </Routes>
            </Col>
          </Row>
        </Container>
      </div>
    </Router>
  );
}

export default App;