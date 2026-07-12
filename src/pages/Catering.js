import React from "react";
import "../styles/Catering.css";

function Catering() {
  return (
    <main className="cateringPage">
      <section className="cateringHero">
        <div className="cateringHeroContent">
          <p className="cateringEyebrow">New York Style Pizza & Deli</p>

          <h1>Catering for Every Occasion</h1>

          <p>
            From office lunches and family gatherings to parties and special
            events, we make feeding your guests simple and delicious.
          </p>

          <div className="cateringHeroButtons">
            <a href="#catering-form" className="cateringPrimaryButton">
              Request Catering
            </a>

            <a href="tel:+14434776630" className="cateringSecondaryButton">
              Call (443) 477-6630
            </a>
          </div>
        </div>
      </section>

      <section className="cateringIntro">
        <div>
          <p className="cateringSectionLabel">Made for your event</p>

          <h2>Fresh food your guests will love</h2>

          <p>
            Choose from pizza, subs, sandwiches, wings, salads, sides, desserts,
            and more. We can help you select the right amount of food for your
            group.
          </p>
        </div>
      </section>

      <section className="cateringOptions">
        <article className="cateringCard">
          <span className="cateringCardNumber">01</span>
          <h3>Office Lunches</h3>
          <p>
            Convenient meals for team meetings, employee lunches, conferences,
            and business events.
          </p>
        </article>

        <article className="cateringCard">
          <span className="cateringCardNumber">02</span>
          <h3>Parties & Celebrations</h3>
          <p>
            Pizza, subs, wings, salads, and crowd favorites for birthdays,
            graduations, and family celebrations.
          </p>
        </article>

        <article className="cateringCard">
          <span className="cateringCardNumber">03</span>
          <h3>Large Gatherings</h3>
          <p>
            Flexible catering selections for community events, school
            functions, and larger groups.
          </p>
        </article>
      </section>

      <section className="cateringSteps">
        <p className="cateringSectionLabel">How it works</p>
        <h2>Planning your catering order is easy</h2>

        <div className="cateringStepsGrid">
          <div>
            <strong>1</strong>
            <h3>Tell us about your event</h3>
            <p>Share your date, guest count, location, and food preferences.</p>
          </div>

          <div>
            <strong>2</strong>
            <h3>Choose your menu</h3>
            <p>
              We will help you create an order that fits your group and budget.
            </p>
          </div>

          <div>
            <strong>3</strong>
            <h3>Confirm your order</h3>
            <p>
              Once everything is confirmed, we will prepare your food for the
              requested date and time.
            </p>
          </div>
        </div>
      </section>

      <section className="cateringFormSection" id="catering-form">
        <div className="cateringFormIntro">
          <p className="cateringSectionLabel">Catering request</p>
          <h2>Tell us about your event</h2>
          <p>
            Complete the form below and a member of our team will contact you to
            discuss availability, menu choices, and pricing.
          </p>

          <div className="cateringContactInfo">
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+14434776630">(443) 477-6630</a>
            </p>

            <p>
              <strong>Address:</strong> 106 Market Sq., Cambridge, MD 21613
            </p>
          </div>
        </div>

        <form
          className="cateringForm"
          action="https://formsubmit.co/newyorkdeli2024@gmail.com"
          method="POST"
            >
            <input
            type="text"
            name="_honey"
            tabIndex="-1"
            autoComplete="off"
            className="formHoneypot"
            />

          <input
            type="hidden"
            name="_subject"
            value="New Catering Request"
          />

           <input
            type="hidden"
            name="_autoresponse"
            value="Thank you for contacting New York Style Pizza & Deli! We received your catering request and will contact you as soon as possible."
            />

          <div className="cateringFormRow">
            <label>
              Name
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                required
              />
            </label>

            <label>
              Phone
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
                required
              />
            </label>
          </div>

          <div className="cateringFormRow">
            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                required
              />
            </label>

            <label>
              Event date
              <input type="date" name="eventDate" required />
            </label>
          </div>

          <div className="cateringFormRow">
            <label>
              Number of guests
              <input
                type="number"
                name="guestCount"
                min="1"
                placeholder="Estimated guest count"
                required
              />
            </label>

            <label>
              Event type
              <select name="eventType" defaultValue="" required>
                <option value="" disabled>
                  Select an event
                </option>
                <option value="Office lunch">Office lunch</option>
                <option value="Birthday party">Birthday party</option>
                <option value="Family gathering">Family gathering</option>
                <option value="School event">School event</option>
                <option value="Community event">Community event</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <label>
            Preferred pickup or delivery time
            <input type="time" name="eventTime" />
          </label>

          <label>
            Tell us what you need
            <textarea
              name="message"
              rows="6"
              placeholder="Tell us about your menu preferences, delivery needs, budget, allergies, or special requests."
              required
            ></textarea>
          </label>

          <button type="submit" className="cateringSubmitButton">
            Submit Catering Request
          </button>

          <p className="cateringFormNote">
            Submitting this form does not confirm your order. We will contact
            you to confirm availability and final pricing.
          </p>
        </form>
      </section>
    </main>
  );
}

export default Catering;