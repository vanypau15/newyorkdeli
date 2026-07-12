import React from "react";
import "../styles/Contact.css";

function Contact() {
  return (
    <main className="contactPage">
      <section className="contactHero">
        <div className="contactHeroContent">
          <p className="contactLabel">New York Style Pizza & Deli</p>

          <h1>Get In Touch</h1>

          <p>
            Whether you're placing an order, planning a catering event, or just
            have a question, we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="contactCards">

        <div className="contactCard">
          <h3>📍 Visit Us</h3>
          <p>
            106 Market Sq.<br />
            Cambridge, MD 21613
          </p>
        </div>

        <div className="contactCard">
          <h3>📞 Call Us</h3>
          <a href="tel:+14434776630">
            (443) 477-6630
          </a>
        </div>

        <div className="contactCard">
          <h3>📧 Email</h3>
          <a href="mailto:newyorkdeli2024@gmail.com">
            newyorkdeli2024@gmail.com
          </a>
        </div>

        <div className="contactCard">
          <h3>🕒 Hours</h3>
          <p>
            Monday – Sunday
            <br />
            10:00 AM – 12:00 AM
          </p>
        </div>

      </section>

      <section className="contactFormSection">

        <div className="contactImage"></div>

        <form
          className="contactForm"
          action="https://formsubmit.co/newyorkdeli2024@gmail.com"
          method="POST"
        >

          <input
            type="text"
            name="_honey"
            className="formHoneypot"
            tabIndex="-1"
            autoComplete="off"
          />

          <input
            type="hidden"
            name="_subject"
            value="Website Contact Form"
          />

          <input
            type="hidden"
            name="_template"
            value="table"
          />

          <input
            type="hidden"
            name="_autoresponse"
            value="Thank you for contacting New York Style Pizza & Deli! We'll get back to you as soon as possible."
          />

          <h2>Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
          />

          <textarea
            name="message"
            rows="7"
            placeholder="How can we help?"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>

      <section className="mapSection">

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=106+Market+Sq,+Cambridge,+MD+21613&output=embed"
          loading="lazy"
        ></iframe>

      </section>
    </main>
  );
}

export default Contact;