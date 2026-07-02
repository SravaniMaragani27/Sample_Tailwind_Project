import React from 'react'
import Navbar from './Navbar';
import PageContent1 from './PageContent';

 function Section1({users}) {
  return (
    <div className="h-screen w-full">
        <Navbar/>
        <PageContent1 users={users}/>
    </div>
  )
}


export default Section1;