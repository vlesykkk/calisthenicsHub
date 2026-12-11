function Header(props) {
  return (
    <header className="bg-orange-500 text-white text-center py-12 px-4">
      <h1 className="text-4xl font-bold">{props.title}</h1>
      <p className="mt-2 text-lg">{props.subtitle}</p>
    </header>
  );
}

export default Header;
