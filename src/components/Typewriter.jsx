import { useEffect, useRef, useState } from 'react';
import '../App.css';
import playlistImg from '../assets/playlist-img.jpg';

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
  const endOfPageRef = useRef(null);

  const scrollToBottom = () => {
    endOfPageRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (displayText.length === texts.length) {
      scrollToBottom();
    }
  }, [displayText]);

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
      <div className="playlist">
        <div
          className={
            displayText.length === texts.length
              ? 'playlist-cover-show'
              : 'playlist-cover'
          }
        ></div>
        <iframe
          allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
          frameborder="0"
          height="450"
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
          src="https://embed.music.apple.com/ar/playlist/you-make-loving-fun/pl.u-oZylD69FGmpqxpj"
        ></iframe>
      </div>
      <div ref={endOfPageRef} />
    </div>
  );
};
export default Typewriter;
