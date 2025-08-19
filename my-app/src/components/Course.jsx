const Course = ({ course }) => {
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <h3 className="card-title">{course.title}</h3>
        <h5 className="card-subtitle mb-2 text-muted">{course.subtitle}</h5>
        <p className="card-text">{course.description}</p>
        <button className="btn btn-primary">View Details</button>
      </div>
    </div>
  );
};

export default Course;