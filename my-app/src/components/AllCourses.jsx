import React, { useState,useEffect } from 'react'
import Course from './Course';
import axios from 'axios';

const AllCourses = () => {
    const [course, setCourse] = useState([]);

    useEffect(()=>{
      axios.get('http://localhost:5000/api/courses')
      .then((res)=>{
          setCourse(res.data); 

      }).catch((err) => {
        console.error(err);
      })  
    },[])

    
  return (
    <div>
        <h1>All Courses</h1>
        
        {
          course.length > 0 ? course.map((item) =>
             <Course course= {item} />

        ) : <><p>No course Available</p></>
        }
    </div>
  )
}

export default AllCourses
