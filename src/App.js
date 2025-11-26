import React from 'react';
import BookingForm from './BookingForm';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Little Lemon - Reserve a Table</h1>
      </header>
      <main>
        <BookingForm />
      </main>
      <footer className="footer">
        <p>© Little Lemon</p>
      </footer>
    </div>
  );
}

export default App;
