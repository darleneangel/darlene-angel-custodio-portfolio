// src/components/home/FloatingCollage.jsx

import portraitCutout from "../../assets/profile/portrait.jpg";

function FloatingCollage() {
  return (
    <img
      src={portraitCutout}
      alt="Darlene Angel Custodio 2x2 Portrait"
      className="h-full w-full object-cover object-top rounded-3xl"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

export default FloatingCollage;