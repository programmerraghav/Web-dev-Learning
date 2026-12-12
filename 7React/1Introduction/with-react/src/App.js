import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [value, setValue] = useState(0);
  return (
    <div className="App">
      <Navbar logoContext="Hey Raghav I am a prop" />
      <Footer/>
      <div className='value'>
        {value}
      </div>
      <button onClick={() => {
        setValue(value+1);
      }}>Click me</button>
      <Footer/>
    </div>
  );

}

export default App;
