import React from 'react';
import Header from './components/Header';
import UserInput from './components/UserInput';

function App() {
  return (
    <div>
      <Header subtitle="Plan your savings growth year by year"/>
      <UserInput />
    </div>
  );
}

export default App;