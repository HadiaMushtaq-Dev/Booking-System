import React, { useState } from 'react';

const times = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'
];

export default function BookingForm() {
  const [form, setForm] = useState({
    date: '',
    time: '',
    diners: '2',
    firstName: '',
    lastName: '',
    contact: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  function validate() {
    const e = {};
    if (!form.date) e.date = 'Please select a date';
    if (!form.time) e.time = 'Please select a time';
    if (!form.diners || Number(form.diners) < 1) e.diners = 'Enter number of diners';
    if (!form.firstName.trim()) e.firstName = 'First name required';
    if (!form.lastName.trim()) e.lastName = 'Last name required';
    if (!form.contact.trim()) e.contact = 'Contact required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
   
    setSubmitted({
      ...form,
      confirmedAt: new Date().toISOString()
    });
  }

  return (
    <section className="booking-card" aria-labelledby="reserve-heading">
      <h2 id="reserve-heading">Reserve a Table</h2>

      {submitted ? (
        <div role="status" className="confirmation">
          <h3>Reservation confirmed</h3>
          <p>Thank you, {submitted.firstName}. Your table for {submitted.diners} on {submitted.date} at {submitted.time} is reserved.</p>
          <p>Confirmation time: {new Date(submitted.confirmedAt).toLocaleString()}</p>
          <button onClick={() => { setSubmitted(null); setForm({ date:'', time:'', diners:'2', firstName:'', lastName:'', contact:'' }); }}>Make another booking</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className='field'>
            <label htmlFor='date'>Date</label>
            <input id='date' name='date' type='date' value={form.date} onChange={handleChange} aria-describedby={errors.date ? 'date-error':''} />
            {errors.date && <div className='error' id='date-error'>{errors.date}</div>}
          </div>

          <div className='field'>
            <label htmlFor='time'>Time</label>
            <select id='time' name='time' value={form.time} onChange={handleChange} aria-describedby={errors.time ? 'time-error':''}>
              <option value=''>Select time</option>
              {times.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.time && <div className='error' id='time-error'>{errors.time}</div>}
          </div>

          <div className='field'>
            <label htmlFor='diners'>Number of diners</label>
            <input id='diners' name='diners' type='number' min='1' max='20' value={form.diners} onChange={handleChange} aria-describedby={errors.diners ? 'diners-error':''} />
            {errors.diners && <div className='error' id='diners-error'>{errors.diners}</div>}
          </div>

          <fieldset className='fieldset'>
            <legend>Contact details</legend>

            <div className='field'>
              <label htmlFor='firstName'>First name</label>
              <input id='firstName' name='firstName' type='text' value={form.firstName} onChange={handleChange} aria-describedby={errors.firstName ? 'firstName-error':''} />
              {errors.firstName && <div className='error' id='firstName-error'>{errors.firstName}</div>}
            </div>

            <div className='field'>
              <label htmlFor='lastName'>Last name</label>
              <input id='lastName' name='lastName' type='text' value={form.lastName} onChange={handleChange} aria-describedby={errors.lastName ? 'lastName-error':''} />
              {errors.lastName && <div className='error' id='lastName-error'>{errors.lastName}</div>}
            </div>

            <div className='field'>
              <label htmlFor='contact'>Contact (phone or email)</label>
              <input id='contact' name='contact' type='text' value={form.contact} onChange={handleChange} aria-describedby={errors.contact ? 'contact-error':''} />
              {errors.contact && <div className='error' id='contact-error'>{errors.contact}</div>}
            </div>

          </fieldset>

          <button type='submit' className='submit-btn'>Confirm reservation</button>
        </form>
      )}
    </section>
  );
}
