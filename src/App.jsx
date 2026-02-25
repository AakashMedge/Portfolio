import React, { useState } from "react";
import { gsap } from "gsap";
import Draggable from "gsap/Draggable";

import { Navbar, Welcome, Dock, Home, Photos, Spotlight, BootSequence } from "#components";
import { Finder, Resume, Safari, Terminal, Text, Image, Contact } from "#windows";

gsap.registerPlugin(Draggable);

const App = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);

  return (
    <main>
      {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}

      {!isBooting && (
        <>
          <Navbar />
          <Welcome />
          <Dock />

          <Terminal />
          <Safari />
          <Resume />
          <Finder />
          <Text />
          <Image />
          <Contact />
          <Home />
          <Photos />

          <Spotlight isOpen={isSpotlightOpen} setIsOpen={setIsSpotlightOpen} />
        </>
      )}
    </main>
  );
};

export default App;

