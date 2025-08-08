import React from 'react';
import './ServicesPage.css';

const ServicesPage = () => {
  return (
    <div className="services-page">
      <div className="container">
        <h2>Our Services</h2>
        <p>We offer a wide range of services to meet your business needs. Our team of experts is here to help you with everything from web development to UI/UX design.</p>

        <div className="service-item">
          <h3>Web Development</h3>
          <p>We build responsive, high-performing websites that are tailored to your specific requirements. Whether you need a simple marketing site or a complex web application, we have the skills to deliver.</p>
        </div>

        <div className="service-item">
          <h3>Mobile App Development</h3>
          <p>We create native and cross-platform mobile apps for iOS and Android. Our apps are designed to provide a seamless user experience and drive engagement.</p>
        </div>

        <div className="service-item">
          <h3>UI/UX Design</h3>
          <p>Our design team creates intuitive and visually appealing interfaces that make your product a joy to use. We focus on user-centered design principles to ensure your app is both beautiful and functional.</p>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
