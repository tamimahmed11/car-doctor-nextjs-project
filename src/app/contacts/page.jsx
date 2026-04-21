import React from 'react';
import { MdPhone, MdEmail, MdLocationOn } from 'react-icons/md';

const ContactsPage = () => {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Form */}
        <div className="card bg-base-100 shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Phone</span>
              </label>
              <input
                type="tel"
                placeholder="Your Phone Number"
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                className="textarea textarea-bordered"
                placeholder="Your Message"
                rows="5"
              ></textarea>
            </div>

            <button className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          <div className="card bg-base-100 shadow-lg p-6">
            <div className="flex items-start space-x-4">
              <MdPhone className="text-2xl text-primary mt-1" />
              <div>
                <h3 className="text-lg font-bold">Phone</h3>
                <p className="text-gray-600">+1 (555) 123-4567</p>
                <p className="text-gray-600">+1 (555) 987-6543</p>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg p-6">
            <div className="flex items-start space-x-4">
              <MdEmail className="text-2xl text-primary mt-1" />
              <div>
                <h3 className="text-lg font-bold">Email</h3>
                <p className="text-gray-600">info@cardoctorpro.com</p>
                <p className="text-gray-600">support@cardoctorpro.com</p>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg p-6">
            <div className="flex items-start space-x-4">
              <MdLocationOn className="text-2xl text-primary mt-1" />
              <div>
                <h3 className="text-lg font-bold">Address</h3>
                <p className="text-gray-600">
                  123 Car Street
                  <br />
                  Automotive City, AC 12345
                  <br />
                  United States
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="card bg-base-100 shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6">Business Hours</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold">Monday - Friday</p>
            <p className="text-gray-600">8:00 AM - 6:00 PM</p>
          </div>
          <div>
            <p className="font-semibold">Saturday</p>
            <p className="text-gray-600">9:00 AM - 4:00 PM</p>
          </div>
          <div>
            <p className="font-semibold">Sunday</p>
            <p className="text-gray-600">Closed</p>
          </div>
          <div>
            <p className="font-semibold">Holidays</p>
            <p className="text-gray-600">By Appointment Only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
