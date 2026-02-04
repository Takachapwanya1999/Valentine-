import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Pre-generated random values for animations
const heartData = [...Array(20)].map((_, i) => ({
  id: i,
  x1: (i * 37) % 400 - 200,
  x2: (i * 53) % 400 - 200,
  duration: 3 + (i % 3),
  delay: (i % 5) * 0.4,
}));

const bubbleData = [...Array(10)].map((_, i) => ({
  id: i,
  x1: (i * 23) % 100,
  x2: (i * 47) % 100,
  duration: 2 + (i % 3),
  delay: (i % 4) * 0.5,
}));

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [showCryingScene, setShowCryingScene] = useState(false);
  const [tearLevel, setTearLevel] = useState(0);
  const [guyPosition, setGuyPosition] = useState(50); // percentage from left
  const [isDrowned, setIsDrowned] = useState(false);
  const [showHappyEnding, setShowHappyEnding] = useState(false);
  const [tearsDrying, setTearsDrying] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  // Handle tear filling when crying scene is active
  useEffect(() => {
    let interval;
    if (showCryingScene && !yesPressed && !tearsDrying) {
      interval = setInterval(() => {
        setTearLevel((prev) => {
          if (prev >= 100) {
            setIsDrowned(true);
            return 100;
          }
          return prev + 0.8;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [showCryingScene, yesPressed, tearsDrying]);

  // Guy walks to corner when crying scene starts
  useEffect(() => {
    if (showCryingScene && !tearsDrying) {
      const walkInterval = setInterval(() => {
        setGuyPosition((prev) => {
          if (prev <= 5) return 5;
          return prev - 0.5;
        });
      }, 50);
      return () => clearInterval(walkInterval);
    }
  }, [showCryingScene, tearsDrying]);

  const handleNoClick = () => {
    if (noCount >= 4) {
      setShowCryingScene(true);
    }
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    if (showCryingScene) {
      setTearsDrying(true);
      // Tears dry up animation
      const dryInterval = setInterval(() => {
        setTearLevel((prev) => {
          if (prev <= 0) {
            clearInterval(dryInterval);
            setShowHappyEnding(true);
            setYesPressed(true);
            return 0;
          }
          return prev - 3;
        });
      }, 30);
    } else {
      setYesPressed(true);
      setShowHappyEnding(true);
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="container">
      <AnimatePresence mode="wait">
        {showHappyEnding ? (
          <motion.div
            key="happy-ending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="happy-ending-container"
          >
            <div className="hearts-container">
              {heartData.map((heart) => (
                <motion.div
                  key={heart.id}
                  className="floating-heart"
                  initial={{ y: 600, x: heart.x1, opacity: 0 }}
                  animate={{
                    y: -100,
                    x: heart.x2,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: heart.duration,
                    repeat: Infinity,
                    delay: heart.delay,
                  }}
                >
                  ❤️
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <img
                src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
                alt="bears kissing"
                className="kiss-gif"
              />
            </motion.div>
            <motion.div
              className="text-success"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              She said YES! 💕
            </motion.div>
            <motion.div
              className="love-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Happily ever after! 💑
            </motion.div>
          </motion.div>
        ) : showCryingScene ? (
          <motion.div
            key="crying-scene"
            className="crying-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Crying Guy */}
            <motion.div
              className="crying-guy"
              style={{ left: `${guyPosition}%` }}
              animate={{
                y: tearLevel > 70 ? (tearLevel - 70) * 3 : 0,
              }}
            >
              <div className="guy-body">
                <div className="guy-head">
                  <div className="face">
                    <div className="eye left">
                      <div className="tear-stream">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="tear"
                            initial={{ y: 0, opacity: 1 }}
                            animate={{ y: 150, opacity: 0 }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              delay: i * 0.3,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="eye right">
                      <div className="tear-stream">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="tear"
                            initial={{ y: 0, opacity: 1 }}
                            animate={{ y: 150, opacity: 0 }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              delay: i * 0.3 + 0.15,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="sad-mouth">😢</div>
                  </div>
                </div>
                <div className="guy-torso">👔</div>
                <motion.div
                  className="guy-arm left"
                  animate={{ rotate: [-10, 10, -10] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  💪
                </motion.div>
                <motion.div
                  className="guy-arm right"
                  animate={{ rotate: [10, -10, 10] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  💪
                </motion.div>
              </div>
            </motion.div>

            {/* Rising Tears / Water */}
            <motion.div
              className="tear-water"
              style={{ height: `${tearLevel}%` }}
            >
              <div className="water-surface">
                <div className="wave"></div>
                <div className="wave"></div>
                <div className="wave"></div>
              </div>
              {/* Bubbles when drowning */}
              {tearLevel > 80 && (
                <div className="bubbles">
                  {bubbleData.map((bubble) => (
                    <motion.div
                      key={bubble.id}
                      className="bubble"
                      initial={{ y: 0, x: bubble.x1 }}
                      animate={{ y: -200, x: bubble.x2 }}
                      transition={{
                        duration: bubble.duration,
                        repeat: Infinity,
                        delay: bubble.delay,
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>

            {/* Drowned Message */}
            {isDrowned && (
              <motion.div
                className="drowned-message"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring" }}
              >
                💔 Drowned in tears... 💔
                <div className="save-me">Click YES to save him! 😭</div>
              </motion.div>
            )}

            {/* Buttons floating above water */}
            <motion.div
              className="buttons-floating"
              style={{
                bottom: `${tearLevel + 10}%`,
              }}
            >
              <motion.button
                className="yes-button save-button"
                onClick={handleYesClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(76, 175, 80, 0.5)",
                    "0 0 40px rgba(76, 175, 80, 0.8)",
                    "0 0 20px rgba(76, 175, 80, 0.5)",
                  ],
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                💚 YES, I'll save you! 💚
              </motion.button>
            </motion.div>

            {/* Corner */}
            <div className="corner">🧱</div>
          </motion.div>
        ) : (
          <motion.div
            key="question"
            className="question-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <img
              className="gif-image"
              src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
              alt="cute bear"
            />
            <h1 className="question-text">Will you be my Valentine?</h1>
            <div className="buttons-container">
              <motion.button
                className="yes-button"
                style={{ fontSize: yesButtonSize }}
                onClick={handleYesClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                Yes
              </motion.button>
              <motion.button
                onClick={handleNoClick}
                className="no-button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ x: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                {noCount === 0 ? "No" : getNoButtonText()}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
