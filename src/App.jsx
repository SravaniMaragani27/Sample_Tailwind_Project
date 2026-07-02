import react from "react";
import Section1 from "./component/secction1/Section1";
import Section2 from "./component/section2/Section2";

function App() {
  const users = [
    {
      color:"blue",
      img: "https://images.unsplash.com/photo-1522152302542-71a8e5172aa1?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag: "Satisfied",
    },
    {
      color:"purple",
      img: "https://media.istockphoto.com/id/1409519679/photo/group-of-women-discussing-in-a-co-working-office.jpg?s=1024x1024&w=is&k=20&c=CxtF152ADTBJCyBrkMbjZQ-_QvMsxkGwwRkMi9yErks=",
      intro: "",
      tag: "Underserved",
    },
    {
      color:"pink",
      img: "https://media.istockphoto.com/id/1355037936/photo/shot-of-a-young-businessman-looking-stressed-while-working-in-a-modern-office.jpg?s=1024x1024&w=is&k=20&c=keYWImA78TOzpWKgsjdtrqe5Y-XndPPrZAPjMuWbuj8=",
      intro: "",
      tag: "Underbanked",
    },
    {
      color:"green",
      img: "https://media.istockphoto.com/id/1591572504/photo/cheerful-businesswomen-shaking-hands-in-meeting-room.jpg?s=1024x1024&w=is&k=20&c=GYtKvPPbShP3JOyGRZdlakcQE2_h0skl6g6bU0r83qk=",
      intro: "",
      tag: "Underbanked",
    },
  ];

  return (
    <div>
      <Section1 users={users} />
      {/* <Section2 /> */}
    </div>
  );
}

export default App;
