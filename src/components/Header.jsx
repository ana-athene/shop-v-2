function Header() {
  return (
    <header
      className="text-white h-[600px] bg-cover bg-center"
      style={{ backgroundImage: "url('./src/assets/header.jpg')" }}
    >
      <div className="w-full max-w-5xl mx-auto px-4 h-full flex flex-col">
        <h1 className="mt-auto mb-2 text-white font-bold text-2xl">
          Your next adventure starts here...
        </h1>
      </div>
    </header>
  );
}

export default Header;