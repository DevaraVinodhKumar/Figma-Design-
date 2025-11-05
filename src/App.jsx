import React, { useEffect, useState } from 'react'
import { BtnComponent } from './Component/BtnComponent';
import { JobInfo } from './Component/JobInfo';

export const App = () => {
 const [loading,setLoading] = useState(true);
 const [jobs,setJobs] = useState([]);
 const [currentItem,setCurrentItem] = useState(0)
 
 const url = "https:/www.course-api.com/react-tabs-project";
 //Function
  const fetching = async () => {
    try{ 
      setLoading(true);
      const response = await fetch(url)
      const data = await response.json();
      setJobs(data);
      //console.log(data)
      setLoading(false);
    }catch(error){
      setLoading(false);
      console.log(error);
    }
  }
  //this is useEffect for side effect
  useEffect(() => {
    fetching()
  },[]);
  
  //loading before rendering
  if(loading){
    return (
      <section>
        <div>Loading.....</div>
      </section>
    )
  }
  return (
    <section className='jobs-center'>
      {/*BtnComponent*/}
      <BtnComponent jobs={jobs} currentItem={currentItem} setCurrentItem={setCurrentItem}/>
      {/*JobInfo*/}
      <JobInfo jobs={jobs} currentItem={currentItem}/>
    </section>
  )
}
