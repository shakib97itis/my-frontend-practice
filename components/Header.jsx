import Logo from './Logo';
import Search from './Search';
import Sidebar from './Sidebar';
import ThemeToggle from './ThemeToggle';

const Header = ({docs}) => {
  return (
    <header className="fixed inset-y-0 left-0 z-40 contents w-72 overflow-y-auto border-r border-app-border px-6 pb-8 pt-4 lg:block xl:w-80">
      <Logo />
      <div className="fixed inset-x-0 top-0 z-50 bg-app-bg/90 px-4 backdrop-blur-sm transition sm:px-6 lg:left-72 lg:z-30 lg:px-8 xl:left-80">
        <div className="container flex h-14 items-center justify-between gap-12">
          <div className="absolute inset-x-0 top-full h-px bg-app-border transition"></div>
          <Search />
          <ThemeToggle />
        </div>
      </div>
      <Sidebar docs={docs} />
    </header>
  );
};

export default Header;
