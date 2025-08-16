import React from "react";
import SectionHeader from "./SectionHeader";
import { coursesData } from "../data";
import Course from "./Course";

export default function Courses() {
  return (
    <section id="courses">
      <div className="container">
        <SectionHeader
          title="Make Online Education Acessible"
          description="Education is the most powerful tool to unlock potential,
                    ignite curiosity, and shape a
                    brighter future. At our platform, we
                    believe in making learning accessible, engaging, and transformative,
                    empowering students to achieve their dreams and build the skills they
                    need for success in an ever-changing world."
        />
        <div className="courses-container">
          {coursesData.map((course) => {
            const {
              id,
              img,
              department,
              title,
              rating,
              sales,
              price,
              discount,
              duration,
              lessons,
              description
            } = course;
            return (
              <Course
                key={id}
                img={img}
                department={department}
                title={title}
                rating={rating}
                sales={sales}
                price={price}
                discount={discount}
                duration={duration}
                description={description}
                lessons={lessons}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
