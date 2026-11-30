import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");

  function submitForm(event) {
    event.preventDefault();
    setMessage("Thank you. Your message has been recorded for this demo.");
    event.currentTarget.reset();
  }

  return (
    <section className="form-page">
      <p className="eyebrow">We are here to help</p>
      <h1>Contact us</h1>
      <p>Send a message about a product or your sample order.</p>
      <form className="form-card" onSubmit={submitForm}>
        <label>Name<input name="name" required minLength="2" /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Message<textarea name="message" rows="5" required minLength="5" /></label>
        <button className="button">Send message</button>
        {message && <p className="message success" role="status">{message}</p>}
      </form>
    </section>
  );
}
