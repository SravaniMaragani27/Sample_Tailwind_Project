import React from "react";

function RightCardContent({users,id}) {
  // console.log(users);
  
  return (
    <div className="absolute top-0 left-0 h-full w-full   flex flex-col justify-between p-8">
      <h1 className="bg-white text-xl font-semibold h-12 w-12 rounded-full flex justify-center items-center">
        {id+1}
      </h1>
      <div>
        <p className="leading-relaxed text-white mb-10">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.lure accusamu
          cupiditate voluptatibus mollitia alias tempora!
        </p>
        <div className="flex justify-between mt-14">
          <button  style={{ backgroundColor: users.color }} className=" text-white font-medium px-7 py-3 rounded-full">
            {users.tag}
          </button>
          <button style={{ backgroundColor: users.color }} className="text-white font-medium px-3 py-2 rounded-full">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightCardContent;
