import { useState } from 'react';
import Header from '../components/Header';
import Modal from '../components/Modal';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div>
      <Header title="Contact" subtitle="Questions about training? Send me a message" />

      <form onSubmit={handleSubmit} className="max-w-md mx-auto px-4 mt-10 flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded p-3"
          required
        />
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded p-3"
          required
        />
        <textarea
          placeholder="Your message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border border-gray-300 rounded p-3"
        />
        <button type="submit" className="bg-orange-500 text-white py-3 rounded hover:bg-orange-600">
          Send
        </button>
      </form>

      <Modal isOpen={showModal} onClose={closeModal} title="Message Sent!">
        <p>Thanks {name}, I will get back to you at {email} soon.</p>
      </Modal>
    </div>
  );
}

export default Contact;
