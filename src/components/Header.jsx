import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className={`${true ? "flex" : ""} flex-col items-center mt-2 md:mb-8 mb-16`}>
      <img src={logo} alt="A canvas" className="w-44 h-44 mb-8" />
      <h1 className="text-xl font-semibold tracking-widest text-center uppercase font-family text-amber-800">ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </header>
  );
}
