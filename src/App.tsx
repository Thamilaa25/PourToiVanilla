import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Heart, Stars, Gift, Camera, Music, Sparkles, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [activeTab, setActiveTab] = useState('lettre');

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f43f5e', '#fda4af', '#fff1f2']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f43f5e', '#fda4af', '#fff1f2']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsOpen(true);
      triggerConfetti();
      // Optional: auto-play music when opening
      // if (audioRef.current) {
      //   audioRef.current.play();
      //   setIsPlaying(true);
      // }
    }
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const photos = [
    { src: '/meandyou.jpg', alt: 'moi et toi bébé ❤️', rotate: '-rotate-2' },
    { src: '/zelatiii.jpg', alt: 'Zelatiii ❤️', rotate: 'rotate-3' },
    { src: '/oupsss.jpg', alt: 'oupssii 😂', rotate: '-rotate-1' },
    { src: '/tjrs.jpg', alt: 'dagi ne3ya 😂', rotate: 'rotate-2' },
    { src: '/nechvahhh.jpg', alt: 'cuteeee❤️', rotate: '-rotate-3' },
    { src: '/love.jpg', alt: 'loovee you', rotate: 'rotate-1' },
     { src: '/date.jpg', alt: 'nos datess', rotate: 'rotate-1' },
      { src: '/daily.jpg', alt: ' t tjrs belle ', rotate: 'rotate-1' },
  ];

  const reasons = [
    "Tu sais toujours comment me faire rire",
    "Tu es toujours là pour m'écouter",
    "zin im ",
    "thimchachin im meqrith",
    "Tu as un cœur en or"
  ];

  return (
    <div className="min-h-screen bg-rose-50 text-rose-900 font-sans selection:bg-rose-200 overflow-x-hidden">
      {/* Hidden audio element - you can add a real song URL here later */}
      <audio ref={audioRef} loop>
        <source src="https://assets.mixkit.co/music/preview/mixkit-happy-times-158.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="suspense"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -50 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950 p-4"
          >
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center cursor-pointer relative overflow-hidden"
              onClick={handleNextStep}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-300 via-rose-500 to-rose-300" />
              
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="py-8"
                  >
                    <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4">
                      Coucou toi...
                    </h1>
                    <p className="text-rose-600 font-medium">
                      J'ai un petit truc pour toi.
                    </p>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="py-8"
                  >
                    <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4">
                      Tu es prête ?
                    </h1>
                    <p className="text-rose-600 font-medium">
                      Sûre et certaine ?
                    </p>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="py-8"
                  >
                    <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4">
                      Attention...
                    </h1>
                    <p className="text-rose-600 font-medium">
                      3... 2... 1...
                    </p>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
                    >
                      <Gift className="w-12 h-12 text-rose-500" />
                    </motion.div>
                    
                    <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4">
                      Tadaaaa !
                    </h1>
                    <p className="text-rose-600 mb-8 font-medium">
                      Clique pour ouvrir ton cadeau 🎁
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center mx-auto gap-2 mt-4"
              >
                <Sparkles className="w-5 h-5" />
                {step < 3 ? "Continuer" : "Ouvrir"}
              </motion.button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main Content */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-rose-50"
        >
          {/* Floating Music Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            onClick={toggleAudio}
            className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-rose-100 text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <Music className={`w-6 h-6 ${isPlaying ? 'animate-spin-slow' : ''}`} />
          </motion.button>

          {/* Hero Section */}
          <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-rose-950 px-4 py-20">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-rose-900/50 to-rose-950/90" />
            </div>
            
            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <PartyPopper className="w-16 h-16 text-rose-300 mx-auto mb-6" />
                </motion.div>
                
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 drop-shadow-xl">
                  Joyeux Anniversaire
                  <br />
                  <span className="text-rose-300 italic text-4xl md:text-6xl mt-4 block">Vanilatyy</span>
                </h1>
                <p className="text-xl md:text-2xl text-rose-100 font-light max-w-2xl mx-auto mb-12">
                  À ma meilleure amie, ma confidente, ma complice de toujours.
                </p>

                {/* Navigation Buttons directly in Hero */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab('lettre');
                      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                    }}
                    className="bg-rose-500 text-white px-8 py-4 rounded-full font-medium shadow-lg hover:bg-rose-600 transition-colors w-full md:w-auto"
                  >
                    Clique pour lire mon message 💌
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab('raisons');
                      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                    }}
                    className="bg-white/10 backdrop-blur-md text-white border border-rose-300/30 px-8 py-4 rounded-full font-medium shadow-lg hover:bg-white/20 transition-colors w-full md:w-auto"
                  >
                    Pourquoi tu es la meilleure ✨
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setActiveTab('photos');
                      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                    }}
                    className="bg-white text-rose-900 px-8 py-4 rounded-full font-medium shadow-lg hover:bg-rose-50 transition-colors w-full md:w-auto"
                  >
                    Clique pour voir nos photos 📸
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Navigation Tabs - Hidden from here, moved to Hero section */}
          <div className="min-h-screen">
            <AnimatePresence mode="wait">
              {/* Letter Section */}
              {activeTab === 'lettre' && (
                <motion.section 
                  key="lettre"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="py-12 md:py-24 px-4 bg-white relative overflow-hidden"
                >
                  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                    <motion.div 
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="w-full lg:w-1/2"
                    >
                      <img 
                        src="/hero.jpg" 
                        alt="Nous deux" 
                        className="rounded-3xl shadow-2xl object-cover w-full h-[600px]"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="w-full lg:w-1/2 bg-rose-50/50 backdrop-blur-lg rounded-[2rem] p-8 md:p-12 shadow-sm border border-rose-100 relative"
                    >
                      <div className="absolute -top-6 left-8 bg-rose-100 p-4 rounded-full shadow-lg">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                      </div>
                      
                      <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-8 text-rose-800">
                        Mon Message Pour Toi
                      </h2>
                      
                      <div className="space-y-6 text-lg text-rose-700 leading-relaxed font-serif relative">
                        <p className="text-2xl font-bold text-rose-500">Ma chérie,</p>
                        
                        <p>
                          Aujourd'hui est un jour très spécial, car c'est l'anniversaire de ma personne préférée au monde. Je voulais marquer le coup et te faire une petite surprise !
                        </p>
                        
                        <div className="border-l-4 border-rose-300 pl-6 py-2 my-6 italic text-rose-600 bg-rose-100/50 rounded-r-xl">
                          "Une meilleure amie, c'est celle qui connaît toutes tes histoires. Mais une vraie meilleure amie, c'est celle qui les a vécues avec toi."
                        </div>
                        
                        <p>
                          Je repense à tous nos fous rires, nos soirées à refaire le monde, nos petits secrets et nos grandes aventures. Tu es la sœur que j'ai choisie, et je suis tellement reconnaissante de t'avoir dans ma vie.
                        </p>
                        <p>
                          Je te souhaite une année remplie de bonheur, de réussite, de rires et de moments inoubliables. Ne change jamais, tu es parfaite comme tu es.
                        </p>
                        <p>Sermgham Ayen yelhan prsk ulim yelha , Inchalah attewdhadh akk anda thevghidh</p>
                        <p>Mon amie nchlah attefadh argaz l3ali akmisfrhannn s thebouchthis themqratttttt attas atats n yidhriman bien sur .</p>
                        <p className="font-medium">
                          Profite bien de ta journée  ! 🥂 et saha aidek ma Vanilla
                        </p>
                        
                        <div className="pt-8 flex justify-end items-center gap-4">
                          <div className="text-right">
                            <p className="font-bold text-xl text-rose-800">Habibatokii qui t'adore</p>
                            <p className="text-rose-400 text-sm">Pour toujours ❤️</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.section>
              )}

              {/* 5 Reasons Why You're The Best */}
              {activeTab === 'raisons' && (
                <motion.section 
                  key="raisons"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="py-12 md:py-24 bg-white relative"
                >
                  <div className="max-w-4xl mx-auto px-4">
                    <motion.h2 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="text-4xl font-serif font-bold text-center text-rose-800 mb-16"
                    >
                      5 Raisons Pour Lesquelles<br/>Tu Es La Meilleure
                    </motion.h2>

                    <div className="space-y-6">
                      {reasons.map((reason, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                          className="flex items-center gap-6 bg-rose-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="w-12 h-12 bg-rose-200 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-rose-700 text-xl">
                            {index + 1}
                          </div>
                          <p className="text-xl text-rose-800 font-medium">{reason}</p>
                          <Stars className="w-6 h-6 text-rose-300 ml-auto hidden md:block" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.section>
              )}

              {/* Polaroids Gallery Section */}
              {activeTab === 'photos' && (
                <motion.section 
                  key="photos"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="py-12 md:py-24 px-4 bg-rose-900 relative overflow-hidden rounded-t-[3rem]"
                >
                  <div className="absolute inset-0 opacity-20">
                    <img src="/timeline-bg.jpg" alt="background" className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      className="text-center mb-20"
                    >
                      <div className="inline-block bg-white/10 p-4 rounded-full backdrop-blur-sm mb-6">
                        <Camera className="w-10 h-10 text-rose-200" />
                      </div>
                      <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">Le Mur des Souvenirs</h2>
                      <p className="text-rose-200 max-w-2xl mx-auto text-lg">
                        Parce qu'une image vaut mille mots...
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 px-4 md:px-12">
                      {photos.map((photo, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.05, zIndex: 10, rotate: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ 
                            delay: index * 0.1, 
                            duration: 0.4,
                            type: "spring"
                          }}
                          className={`bg-white p-4 pb-16 rounded-sm shadow-2xl relative ${photo.rotate} transition-transform duration-300`}
                        >
                          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/50 backdrop-blur-sm shadow-sm rounded-sm z-20" /> {/* Tape effect */}
                          <div className="aspect-square overflow-hidden bg-rose-100">
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              className="w-full h-full object-cover filter contrast-110"
                            />
                          </div>
                          <div className="absolute bottom-0 left-0 w-full h-16 flex items-center justify-center px-4">
                            <p className="text-xl font-serif text-gray-800 font-medium text-center custom-marker-font">
                              {photo.alt}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="mt-20 text-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={triggerConfetti}
                        className="bg-white text-rose-900 px-8 py-4 rounded-full font-bold shadow-xl hover:bg-rose-50 transition-colors inline-flex items-center gap-3"
                      >
                        <PartyPopper className="w-6 h-6 text-rose-500" />
                        Encore des confettis !
                      </motion.button>
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <footer className="py-16 bg-rose-950 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900 to-rose-950" />
            <div className="relative z-10">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-6" />
              </motion.div>
              <p className="text-rose-200 font-medium text-lg">
                Fait avec beaucoup d'amour, pour ma meilleure amie.
              </p>
              <p className="text-2xl font-serif text-white mt-4 font-bold">
                Joyeux Anniversaire ! 🎉
              </p>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}

export default App;