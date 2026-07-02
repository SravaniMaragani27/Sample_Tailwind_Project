import React from 'react'
import RightCard from './RightCard';

function RightConent({users}) {
  // console.log(users);

  
  return (
    <div id="right" className='h-full p-6 overflow-x-auto rounded-4xl flex flex-nowrap gap-10 w-2/3'>
      {users.map((item,index)=>(
        // {console.log(item);}
       <RightCard key={index}  id={index} users={item}/>  
      //  {console.log(users);}
      ))}
       {/* <RightCard/>
       <RightCard/>
       <RightCard/> */}
    </div>
  )
}

export default RightConent