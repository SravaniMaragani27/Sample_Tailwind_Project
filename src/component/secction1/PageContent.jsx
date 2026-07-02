import React from 'react'
import LeftText from './LeftText';
import RightConent from './RightConent';

function PageContent1({users}) {
  // console.log(users);
  
  return (
    <div className="py-3 px-18 h-[90vh]  flex gap-10 items-center">
        <LeftText/>
        <RightConent users={users}/>
    </div>
  )
}

export default PageContent1