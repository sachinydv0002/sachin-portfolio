import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";
import whatsappLogo from "../../public/whatsapp.png";
import instagramLogo from "../../public/insta.png";
import facebookLogo from "../../public/facebook.png";

import "../CSS/Contact.css"
import '../index.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.contact || !form.subject || !form.message) {
      setStatus("⚠️ Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const isEmail = emailPattern.test(form.contact);
    if (!isEmail && isNaN(form.contact)) {
      setStatus("⚠️ Please enter a valid email or phone number.");
      return;
    }

    setStatus("Sending...");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          contact_info: form.contact,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          setForm({ name: "", contact: "", subject: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error);
          setStatus("❌ Failed to send. Try again later.");
        }
      );
  };

  const quickLinks = [
    { title: 'GitHub', img: githubLogo, link: 'https://github.com/sachinydv0002/' },
    { title: 'LinkedIn', img: linkedinLogo, link: 'https://www.linkedin.com/in/sachinydv0002/' },
    { title: 'Email', img: gmailLogo, link: 'mailto:sachincseiot@gmail.com' },
    { title: 'WhatsApp', img: whatsappLogo, link: 'https://wa.me/917549171480' },
    { title: 'Instagram', img: instagramLogo, link: 'https://www.instagram.com/sachinydv0002_/' },
    { title: 'Facebook', img: facebookLogo, link: 'https://www.facebook.com/profile.php?id=100054782516915' },
  ];

  return (
    <section id="contact" className="contact-section">
      <motion.div
        className="contact-heading"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="contact-eyebrow">GET IN TOUCH</span>
        <h1 className="contact-title">Let’s build something great</h1>
        <p className="contact-subtitle">
          Have a project in mind or just want to say hello? I’d love to hear from you.
        </p>
      </motion.div>

      <div className="contact-layout">
        <motion.aside
          className="contact-intro"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.65 }}
        >
          <div className="contact-availability">
            <span className="contact-availability__dot" />
            Open to connecting
          </div>
          <h2>Let’s talk about your next idea.</h2>
          <p>
            Send a message using the form, or connect with me on your preferred platform.
            I’ll get back to you as soon as I can.
          </p>
          <h3 className="contact-links-title">Find me online</h3>
          <div className="contact-links">
            {quickLinks.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target={item.link.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.link.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="social-link"
                aria-label={item.title}
              >
                <img src={item.img} alt="" className="social-icon" />
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </motion.aside>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
          className="contact-form"
        >
          <div className="contact-form__heading">
            <h2>Send me a message</h2>
            <p>Share a few details and I’ll get back to you.</p>
          </div>
          <div className="contact-form__fields">
            <label>
              Your name
              <input type="text" name="name" placeholder="e.g. Alex Johnson" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email or phone
              <input type="text" name="contact" placeholder="you@example.com" value={form.contact} onChange={handleChange} required />
            </label>
            <label className="contact-form__wide">
              Subject
              <input type="text" name="subject" placeholder="What would you like to discuss?" value={form.subject} onChange={handleChange} required />
            </label>
            <label className="contact-form__wide">
              Message
              <textarea name="message" placeholder="Tell me a little about it..." value={form.message} onChange={handleChange} rows="5" required />
            </label>
          </div>
          <motion.button type="submit" className="contact-btn" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            Send message <span aria-hidden="true">→</span>
          </motion.button>

          {status && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="contact-status"
            >
              {status}
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
