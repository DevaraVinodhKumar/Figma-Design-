import React from 'react'
import { Duties } from './Duties';

export const JobInfo = ({jobs,currentItem}) => {
  const {title,duties,dates,company} = jobs[currentItem];
  return (
    <article className='job-info'>
        <h3>{title}</h3>
        <span className='job-company'>{company}</span>
        <p className='job-data'>{dates}</p>
        <Duties duties={duties}/>
    </article>
  )
}
