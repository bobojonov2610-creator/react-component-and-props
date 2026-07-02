import Banner from "./Banner";
import Navbar from "./Navbar";

function Header() {
  return (
    <header>
      <Banner />
      <Navbar name="John" />
    </header>
  );
}

export default Header;