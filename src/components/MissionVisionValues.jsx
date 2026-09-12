import React from "react";

const blocks = [
  {
    text: "सुधार मित्र मंडळाची स्थापना सन १९८९ साली परिसरातील उत्साही तरुणांनी एकत्र येऊन केली.",
  },
  {
    text: "गेली ३७ वर्षे आम्ही सार्वजनिक गणेशोत्सव मोठ्या भक्तिभावाने आणि उत्साहात साजरा करत आहोत. गणेशोत्सवासोबतच विविध सांस्कृतिक व सामाजिक कार्यक्रमांचे आयोजन करून समाजात एकता आणि संस्कृती जपण्याचे कार्य आमचे मंडळ करत आहे.",
  },
  {
    text: "एक छोट्या रोपट्यापासून सुरू झालेला हा प्रवास आज वटवृक्ष बनला आहे",
  }];
  {/*{
    title: "OUR VISION",
    text: "Founded in 1993 by Jai Hanuman Bal Mitra Mandal, this institution aims to celebrate Ganesh Chaturthi as a public festival for all.",
  },
  {
    title: "OUR VALUES",
    text: "More than a festival — a celebration of community, culture, and devotion. Together we strengthen bonds and work towards peace and prosperity.",
  },
];*/}

export default function MissionVisionValues() {
  return (
    <div className="space-y-9 lg:max-w-none lg:flex-1">
      {blocks.map((block) => (
        <div key={block.title} className="flex gap-4 fade-up">
          <div className="w-1 rounded-full shrink-0" style={{ background: "var(--royal-gold)" }} />
          <div>
            <h3
              className="font-display text-lg sm:text-xl tracking-[0.18em] mb-2"
              style={{ color: "var(--deep-maroon)" }}
            >
              {block.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#5c4a3a" }}>
              {block.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
