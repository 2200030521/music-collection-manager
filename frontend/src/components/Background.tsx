import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const Background = () => {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1, 
      }}
      options={{
        background: {
          color: "transparent", 
        },
        particles: {
          number: { value: 40 },
          color: {
            value: ["#00ffff", "#ff00ff", "#00ff99", "#ff9900"],
          },
          shape: {
            type: "polygon",
            polygon: { sides: 6 },
          },
          opacity: { value: 0.5 },
          size: { value: 3 },
          links: {
            enable: true,
            distance: 120,
            color: "#00ffff",
            opacity: 0.3,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.5,
          },
        },
      }}
    />
  );
};

export default Background;