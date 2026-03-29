import React from "react";
import "./ClientLinkedinTestimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  { name: "Nagesh Krishnamurthy", image: "/Images/nagesh.jpg", review: "The resume and LinkedIn updates added clear value and helped present my experience better." },
  { name: "Nirupama Balu", image: "/Images/nirupama.jpg", review: "Excellent job on resume, cover letter and LinkedIn profile. Highly recommend HRA Solutions." },
  { name: "Shaifali Gupta", image: "/Images/shaifali.jpg", review: "Timely project delivery and great suggestions. You added great value to my work." },
  { name: "Shaik Kaleelur Rahman", image: "/Images/kaleelur.jpg", review: "Thank you very much for your services. Truly appreciate it." },
  { name: "Nijin Prakash (PMP)", image: "/Images/nijin.jpg", review: "Outstanding work. Resume and LinkedIn look sharp and professional." },
  { name: "Eslam Hanafy", image: "/Images/eslam.png", review: "Professional, clear communication and great final results. Highly recommended." },
  { name: "Rupanwita Mohanty", image: "/Images/rupanwita.png", review: "Seamless experience and impressive turnaround time." },
  { name: "Persetti Vishal", image: "/Images/persetti.png", review: "Best experience with a professional resume layout and real-world readiness." },
  { name: "Ashish Chaturvedy", image: "/Images/ashish.jpg", review: "Resume truly reflects my actual skills and achievements." },
  { name: "Terse Daka", image: "/Images/terseedaka.jpg", review: "Clean, professional, and perfectly aligned with target roles." },
  { name: "Soumya Kapoor", image: "/Images/soumya.jpg", review: "Excellent job on resume, cover letter, and LinkedIn profile." },
  { name: "Suchita Penubothu", image: "/Images/suchita.jpg", review: "HRA Solutions really elevated my profile and confidence." },
  { name: "Alex Burley", image: "/Images/alex.jpg", review: "Highly recommend HRA Solutions. Excellent execution." },
  { name: "Redha Alsada", image: "/Images/redha.jpg", review: "Outstanding resume writing services with professionalism and precision." },
  { name: "Vanaja Vasireddy", image: "/Images/vanaja.jpg", review: "Exceptional service and very well-structured output." },
];

export default function ClientLinkedinTestimonials() {
  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">What Our Clients Say</h2>
      <p className="testimonial-subtitle">Trusted by Professionals Worldwide</p>

      <Swiper
        modules={[Autoplay]}
        loop
        speed={2700}                 // 🔥 FAST
        autoplay={{
          delay: 0,                  // 🔥 NO PAUSE
          disableOnInteraction: false
        }}
        freeMode
        freeModeMomentum={false}
        allowTouchMove={false}       // 🔥 TOUCH DOES NOTHING
        spaceBetween={20}
        slidesPerView={3}
        breakpoints={{
          0: { slidesPerView: 1.2 },
          640: { slidesPerView: 1.4 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="testimonial-swiper"
      >
        {testimonials.map((t, i) => (
          <SwiperSlide key={i}>
            <div className="testimonial-card">
              <img src={t.image} alt={t.name} className="testimonial-avatar" />
              <h3 className="testimonial-name">{t.name}</h3>
              <div className="stars">★★★★★</div>
              <p className="review">“{t.review}”</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
