import React from "react";
import { FaBookOpen, FaChevronRight, FaStar } from "react-icons/fa";
import { IoMdAlarm } from "react-icons/io";

export default function Course({
  img,
  title,
  department,
  lessons,
  duration,
  discount,
  price,
  sales,
  rating,
  description
}) {
  return (
    <div className="course">
      <span className="sale">Sale</span>
      <img src={img} alt={title} height={250}/>
      <div className="content">
        <div className="course-field">
          <p className="department">{department}</p>
          <p className="rating"><FaStar />{rating}</p>
        </div>
        <h3>{title}</h3>
        <p className="description">{description}</p>
        <p className="sales">{sales} Sales</p>
        <p className="price">
          <del>{price}</del>
          <span className="text-socendary">{discount}</span>
        </p>
        <div className="course-info">
          <p><IoMdAlarm />{duration}</p>
          <p> <FaBookOpen />{ lessons}</p>
        </div>
        <a href="/" className="btn-learn">Learn More <FaChevronRight /></a>

      </div>
    </div>
  );
}
