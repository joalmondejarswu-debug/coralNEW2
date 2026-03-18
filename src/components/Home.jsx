import React from 'react';
import Hero from './Hero';
import Welcome from './Welcome';
import About from './About'; // This is the short summary on the homepage
import Rooms from './Rooms';
import Testimonial from './Testimonial';
import Amenities from './Amenities';

const Home = () => {
  return (
    <>
      <Hero />
      <Welcome />
      <About />
      <Rooms />
      <Testimonial />
      <Amenities />
    </>
  );
};

export default Home;