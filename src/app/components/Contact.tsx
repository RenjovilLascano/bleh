import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-[color:var(--bs-body-bg)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--bs-body-color)' }}>
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-[color:var(--bs-card-bg)] rounded-2xl shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block mb-2 font-medium" style={{ color: 'var(--bs-body-color)' }}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 transition-all duration-300"
                style={{ 
                  '--tw-ring-color': 'var(--bs-primary)',
                } as React.CSSProperties}
                placeholder="Your full name"
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block mb-2 font-medium" style={{ color: 'var(--bs-body-color)' }}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 transition-all duration-300"
                style={{ 
                  '--tw-ring-color': 'var(--bs-primary)',
                } as React.CSSProperties}
                placeholder="your.email@example.com"
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label htmlFor="message" className="block mb-2 font-medium" style={{ color: 'var(--bs-body-color)' }}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 transition-all duration-300 resize-none"
                style={{ 
                  '--tw-ring-color': 'var(--bs-primary)',
                } as React.CSSProperties}
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-8 py-4 rounded-xl text-white font-medium transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2"
              style={{ backgroundColor: 'var(--bs-primary)' }}
            >
              <Send className="h-5 w-5" />
              Send Message
            </button>
          </form>

          {/* Social Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-center text-gray-600 mb-6">Or connect with me on</p>
            <div className="flex justify-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-full border-2 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                style={{ borderColor: 'var(--bs-primary)', color: 'var(--bs-primary)' }}
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-full border-2 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                style={{ borderColor: 'var(--bs-primary)', color: 'var(--bs-primary)' }}
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:your.email@example.com"
                className="p-4 rounded-full border-2 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                style={{ borderColor: 'var(--bs-primary)', color: 'var(--bs-primary)' }}
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
