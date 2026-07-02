function Navbar(props) {
  console.log(props);

  return (
    <nav>
      <h1>Navbar</h1>
      <h3>{props.name}</h3>
    </nav>
  );
}

export default Navbar;