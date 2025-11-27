import img from "../assets/students-learning.avif";
import instituteimg from "../assets/institue.jpeg";

const InstituteImage = () => {
  return (
    <div className="space-y-4">
       <img
        src={instituteimg}
        alt="Institute Building"
        className="rounded-lg shadow-lg w-full object-cover"
      />

      <img
        src={img}
        alt="Students Learning"
        className="rounded-lg shadow-lg w-full object-cover"
      />
     
    </div>
  );
};

export default InstituteImage;
