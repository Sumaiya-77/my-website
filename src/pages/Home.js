// Home.js
import ServicesSection from './ServicesSection';

import ClientLinkedinTestimonials from "../components/ClientLinkedinTestimonials";

import Hero from '../components/Hero';



const Home = () => {
  return (
    <>
      <Hero />
      <div id="services">
  <ServicesSection />
</div>
      <ClientLinkedinTestimonials />
   
    </>
  );
};

export default Home;
