import { Menu, Language, AccountCircle } from '@mui/icons-material';
import { IconButton } from '@mui/material';

const Header = () => {
  return (
    <header className="bg-black backdrop-blur-sm border-b border-cyan-500/20 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left Section - Menu and Logo */}
        <div className="flex items-center gap-4">
          <IconButton size="small" className="text-white">
            <Menu className="text-white" />
          </IconButton>
          <h1 className="text-white text-lg font-semibold">Webpage</h1>
        </div>

        {/* Right Section - Icons */}
        <div className="flex items-center gap-2">
          <IconButton size="small">
            <Language className="text-white text-xl" />
          </IconButton>
          <IconButton size="small">
            <AccountCircle className="text-white text-xl" />
          </IconButton>
          <span className="text-white text-sm ml-2">user</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
