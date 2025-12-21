import { useEffect, useRef, useState } from 'react';
import '../App.css';

const Typewriter = ({
  texts = [],
  typingSpeed = 8,
  deletingSpeed = 10,
  pauseTime = 1500,
  animationType = 'typeonly',
}) => {
  const textsArray = Array.isArray(texts) ? texts : [texts];
  const [displayText, setDisplayText] = useState('');

  const currentTextIndex = useRef(0);
  const currentCharIndex = useRef(0);
  const isDeleting = useRef(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    currentTextIndex.current = 0;
    currentCharIndex.current = 0;
    isDeleting.current = false;
    setDisplayText('');

    const type = () => {
      const currentText = textsArray[currentTextIndex.current];
      if (!currentText) return;

      if (!isDeleting.current) {
        if (currentCharIndex.current < currentText.length) {
          const char = currentText.charAt(currentCharIndex.current);
          setDisplayText((prev) => prev + char);
          currentCharIndex.current++;
        } else {
          if (
            animationType === 'typeDelete' ||
            animationType === 'typeDeleteLoop'
          ) {
            timeoutRef.current = setTimeout(() => {
              isDeleting.current = true;
              type();
            }, pauseTime);
            return;
          }
          return;
        }
      } else {
        setDisplayText((prev) => prev.slice(0, -1));
        if (displayText.length === 0) {
          isDeleting.current = false;
        }
      }

      const speed = isDeleting.current
        ? 1000 / deletingSpeed
        : 1000 / typingSpeed;

      timeoutRef.current = setTimeout(type, speed);
    };

    timeoutRef.current = setTimeout(type, 1000 / typingSpeed);
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="typewriter">
      <span
        id="typewriter-text"
        dangerouslySetInnerHTML={{
          __html: displayText.replace(/\n/g, '<br />'),
        }}
      />
      {displayText.length === texts.length && (
        //acá creo que iría mejor una imagen, sino, sacar el blinking caret
        <a
          href="https://open.spotify.com/playlist/4fB7ksYJHwQCfhuqOF3Jla?si=0cfca33d886c43e2"
          target="_blank"
          rel="noopener noreferrer"
        >
          you make loving fun
        </a>
      )}
    </div>
  );
};

export default Typewriter;
