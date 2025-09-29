import { useState } from 'react';

const SendReminderForm = ({ currentUser }) => {
  const [message, setMessage] = useState('');

  const sendReminder = async () => {
    try {
      const response = await fetch('/api/reminders/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser?.id,
          message: message
        })
      });

      const data = await response.json();
      if (data.success) {
        alert('Reminder sent successfully!');
        setMessage('');
      } else {
        alert('Failed to send reminder');
      }
    } catch (error) {
      console.error('Error sending reminder:', error);
      alert('Error sending reminder');
    }
  };

  return (
    <div>
      <h3>Send Payment Reminder</h3>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter reminder message"
        rows="4"
        cols="50"
      />
      <button onClick={sendReminder}>Send Reminder</button>
    </div>
  );
};

export default SendReminderForm;
