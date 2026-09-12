import React, { useState } from "react";
import { MessageCircle, Heart, Volume2, Maximize, MoreVertical } from "lucide-react";
import DotDivider from "./DotDivider";
import YouTubeIcon from "./YouTubeIcon";

const posts = [
  {
    type: "image",
    gradient: "linear-gradient(160deg,#0b3a5c 0%,#123a2e 45%,#0a2a1c 100%)",
    comments: 10,
    likes: 6552,
    excerpt:
      "विश्वविक्रमी जय जवान गोविंदा पथकाकडून मानवी थरांची दिमाखदार मानवंदना अंधेरीच्या कृपाळू चरणी 🙏 आवाज झाला गोविंदा आला...",
  },
  {
    type: "image",
    gradient: "linear-gradient(160deg,#7a1010 0%,#a4550f 55%,#4a0505 100%)",
    comments: 20,
    likes: 8235,
    excerpt:
      "प्रभु श्रीराम आणि त्यांचे अनन्य भक्त श्री हनुमान यांच्यातील अतुलनीय श्री राम भक्तीचा अद्भुत संगम! ➤ याच पावन संकल्पनेवर आधारित...",
  },
  {
    type: "video",
    comments: 29,
    likes: 9117,
    excerpt: "Biggest Fireworks Andherichakrupalu aagman 🎉🔥 . . Video credit - @pratikpawar_4746 Fire works -...",
  },
];

export default function Blog() {
  return (
    <>
      <DotDivider />

      
        <section className="text-center pt-12 pb-6 px-6">
      <h2
        className="font-display text-3xl sm:text-4xl tracking-[0.25em]"
        style={{ color: "var(--deep-maroon)" }}
      >
        BLOG
      </h2><div className="w-14 h-[3px] mx-auto mt-4 rounded-full" style={{ background: "var(--royal-gold)" }} />
        <p className="mt-5 max-w-md mx-auto text-sm leading-relaxed" style={{ color: "#8a7561" }}>
          || अंधेरीचा कृपाळू || Official Instagram profile &nbsp;
           सुधार मित्र मंडळ &nbsp;&nbsp;&nbsp;&nbsp; Use tag:- #andherichakrupalu ❤️
        </p>

        <div className="max-w-3xl mx-auto text-center mt-10 fade-up">
          <div
            className="rounded-2xl px-8 py-16 shadow-sm"
            style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#fff" }}
          >
            <h3 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: "#3a2f1f" }}>
              Coming Soon
            </h3>
            <p className="text-sm sm:text-base" style={{ color: "#8a8a8a" }}>
              We're working on some great content for you. Check back soon!
            </p>
          </div>
        </div>

        {/*
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {posts.map((post, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden text-left fade-up shadow-sm"
              style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#fff" }}
            >
              {post.type === "image" ? (
                <div className="h-44 sm:h-48" style={{ background: post.gradient }} />
              ) : (
                <div
                  className="relative h-44 sm:h-48 flex items-center justify-center"
                  style={{ background: "linear-gradient(180deg, #2a2a2a 0%, #0d0d0d 100%)" }}
                >
                  <YouTubeIcon size={54} className="drop-shadow-md" />
                  <div className="absolute left-0 right-0 bottom-0 px-3 pb-2">
                    <div className="h-1 rounded-full bg-white/30 mb-2">
                      <div className="h-1 rounded-full bg-white" style={{ width: "20%" }} />
                    </div>
                    <div className="flex items-center justify-between text-white text-[10px]">
                      <span>0:00 / 0:18</span>
                      <div className="flex items-center gap-3">
                        <Volume2 size={13} />
                        <Maximize size={13} />
                        <MoreVertical size={13} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="px-5 py-4">
                <div className="flex items-center gap-4 text-xs mb-2" style={{ color: "#8a8a8a" }}>
                  <span>By Admin</span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={13} /> {post.comments}
                  </span>
                  <span className="flex items-center gap-1" style={{ color: "#e0507a" }}>
                    <Heart size={13} fill="#e0507a" /> {post.likes}
                  </span>
                </div>

                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{
                    color: "#3a2f1f",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {post.excerpt}
                </p>

                <a href="#" className="inline-block mt-2 text-xs sm:text-sm font-semibold" style={{ color: "var(--saffron)" }}>
                  Read more &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>*/}
      </section>

      <DotDivider />
    </>
  );
}
