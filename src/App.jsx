import './App.css';
import Typewriter from './components/Typewriter.jsx';

const App = () => {
  const typewriterText = `This might be a silly gift but oh well, i am, after all, a silly girl. So here's a handmade gift made with tonsssss of love (and patience... also lots of cutouts), hope you like it :-)

  oh! and there's something else...
  ...
  ...
  ...
  bet you wanna know what it is...
  well, you're gonna have to pay a MILLION dollars if you wanna find out
  ¯\_(ツ)_/¯

  i'm just kidding, it's... a playlist!
  (yeah yeah, i got apple music for you... whatever)
  <3

  here:`;

  return (
    <div className="App">
      <Typewriter texts={typewriterText} typingSpeed={10} animationType="typeonly" />
    </div>
  );
};

export default App;
