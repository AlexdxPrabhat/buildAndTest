import React from 'react';
import { 
  Button,
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText
} from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // Sample course data
  const featuredCourses = [
    {
      id: 1,
      title: "Web Development Fundamentals",
      subtitle: "Learn HTML, CSS, and JavaScript",
      description: "Perfect starting point for aspiring web developers"
    },
    {
      id: 2,
      title: "Advanced React Patterns",
      subtitle: "Master hooks and context API",
      description: "Take your React skills to the next level"
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      subtitle: "Build robust server applications",
      description: "Learn to create efficient backend services"
    }
  ];

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '5rem 1rem',
        textAlign: 'center'
      }}>
        <Container>
          <h1 style={{ 
            fontWeight: 700, 
            marginBottom: '1.5rem',
            fontSize: '2.5rem'
          }}>
            Welcome to CourseHub
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            marginBottom: '2.5rem',
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Your gateway to knowledge and skill development
          </p>
          <div style={{ 
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            <Button 
              color="light" 
              size="lg"
              onClick={() => navigate('/courses')}
              style={{ minWidth: '160px' }}
            >
              Browse Courses
            </Button>
            <Button 
              outline 
              color="light" 
              size="lg"
              onClick={() => navigate('/addCourses')}
              style={{ minWidth: '160px' }}
            >
              Add New Course
            </Button>
          </div>
        </Container>
      </div>

      {/* Features Section */}
      <Container style={{ padding: '4rem 0' }}>
        <h2 style={{ 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#343a40'
        }}>
          Why Choose Our Platform?
        </h2>
        <Row>
          <Col md="4" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              backgroundColor: '#f0f5ff',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              fontSize: '2rem'
            }}>
              📚
            </div>
            <h3 style={{ 
              marginBottom: '1rem', 
              color: '#495057'
            }}>
              Quality Content
            </h3>
            <p style={{ color: '#6c757d' }}>
              Carefully curated courses from industry experts
            </p>
          </Col>
          
          <Col md="4" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              backgroundColor: '#f0f5ff',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              fontSize: '2rem'
            }}>
              🔄
            </div>
            <h3 style={{ 
              marginBottom: '1rem', 
              color: '#495057'
            }}>
              Flexible Learning
            </h3>
            <p style={{ color: '#6c757d' }}>
              Learn at your own pace, anytime, anywhere
            </p>
          </Col>
          
          <Col md="4" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ 
              backgroundColor: '#f0f5ff',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              fontSize: '2rem'
            }}>
              🎯
            </div>
            <h3 style={{ 
              marginBottom: '1rem', 
              color: '#495057'
            }}>
              Practical Skills
            </h3>
            <p style={{ color: '#6c757d' }}>
              Focus on real-world applications and projects
            </p>
          </Col>
        </Row>
      </Container>

      {/* Featured Courses Preview */}
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '4rem 0'
      }}>
        <Container>
          <h2 style={{ 
            textAlign: 'center', 
            marginBottom: '3rem',
            color: '#343a40'
          }}>
            Featured Courses
          </h2>
          <Row>
            {featuredCourses.map(course => (
              <Col key={course.id} md="4" style={{ marginBottom: '2rem' }}>
                <Card style={{ 
                  height: '100%',
                  border: 'none',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                  <CardBody>
                    <CardTitle tag="h5" style={{
                      color: '#343a40',
                      marginBottom: '0.75rem'
                    }}>
                      {course.title}
                    </CardTitle>
                    <CardText style={{ 
                      fontStyle: 'italic', 
                      color: '#6c757d',
                      marginBottom: '1rem'
                    }}>
                      {course.subtitle}
                    </CardText>
                    <CardText style={{ color: '#495057' }}>
                      {course.description}
                    </CardText>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Button 
              color="primary" 
              onClick={() => navigate('/courses')}
              size="lg"
            >
              View All Courses
            </Button>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Home;