
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MessageSquare, Send } from 'lucide-react';

const SUPPORT_EMAIL = 'aparnatiwari172004@gmail.com';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-10">
      <div className="mx-auto max-w-3xl">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#164B36] hover:text-[#A17C43]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="rounded-3xl border border-[#E5DDCC] bg-white p-6 shadow-sm sm:p-10">

          {/* Heading */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0EA] text-[#164B36]">
              <MessageSquare size={28} />
            </div>

            <h1 className="text-3xl font-bold text-[#164B36]">
              Contact Us
            </h1>

            <p className="mt-3 text-gray-600">
              Have a question or need assistance? Send us a message.
              We're happy to help.
            </p>
          </div>

          {/* Support Email */}
          <div className="mb-8 flex items-center gap-3 rounded-2xl bg-[#F7F5EF] p-4">
            <Mail className="shrink-0 text-[#A17C43]" size={22} />

            <div>
              <p className="font-semibold text-[#164B36]">
                Nestopia Support
              </p>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="break-all text-sm text-gray-600 hover:text-[#164B36]"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#164B36]">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#164B36]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#164B36]">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#164B36]">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#164B36] px-6 py-3 font-semibold text-white transition hover:bg-[#0D3025]"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
