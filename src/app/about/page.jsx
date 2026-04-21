import About from '@/components/Homepage/About';
import React from 'react';

const AboutPage = () => {
  return (
    <div>
      <About />
      <div className="container mx-auto py-12 px-4">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              At Car Doctor Pro, our mission is to provide top-quality car maintenance and repair services that keep your vehicle running smoothly. We believe in transparency, reliability, and customer satisfaction.
            </p>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Professional and experienced technicians</li>
              <li>Genuine replacement parts</li>
              <li>Quick turnaround time</li>
              <li>Affordable pricing</li>
              <li>24/7 customer support</li>
              <li>Transparent billing</li>
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">Our Team</h2>
            <p className="text-gray-600 leading-relaxed">
              Our team consists of highly trained and certified mechanics with years of experience in the automotive industry. We are committed to delivering the best service possible to ensure your vehicle's longevity and performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
