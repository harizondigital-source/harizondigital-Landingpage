import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import "../styles/contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.service ||
      !form.message
    ) {
      setStatus("All fields are mandatory");
      return;
    }

    setLoading(true);
    setStatus("");

    emailjs
      .send(
        "service_0kdhvzi",
        "template_cz06xbt",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
        "1cqncPUXzh67qFR0X"
      )
      .then(() => {
        setStatus("Message sent successfully!");
        setForm({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
        setLoading(false);
      })
      .catch(() => {
        setStatus("Failed to send message. Please try again.");
        setLoading(false);
      });
  };

  return (
    <section className="contact">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Let’s build something great together</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <a
            href="mailto:harizondigital@gmail.com"
            className="contact-item"
          >
            <FaEnvelope />
            <span>harizondigital@gmail.com</span>
          </a>

          <a
            href="tel:+918668008039"
            className="contact-item"
          >
            <FaPhoneAlt />
            <span>+91 8668008039</span>
          </a>

          <a
            href="https://wa.me/918668008039"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item whatsapp"
          >
            <FaWhatsapp />
            <span>WhatsApp Chat</span>
          </a>

          <a
            href="https://www.instagram.com/harizondigital_?igsh=ZWVnYWJoZTBrOW9m"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item instagram"
          >
            <FaInstagram />
            <span>Instagram</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            value={form.phone}
            onChange={handleChange}
          />

          <select
            name="service"
            required
            value={form.service}
            onChange={handleChange}
          >
            <option value="">Select Service</option>
            <option value="Website Development">Website Development</option>
            <option value="CRM Software">CRM Software</option>
            <option value="WordPress Plugins">WordPress Plugins</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>

          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows={4}
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && <span className="status">{status}</span>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
