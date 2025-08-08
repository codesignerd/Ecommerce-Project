const Footer = () => (
  <footer className="w-full bg-black text-white py-6 mt-12">
    <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="text-sm">
        &copy; {new Date().getFullYear()} E-Shop. All rights reserved.
      </span>
      <div className="flex gap-4">
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>
        <a href="#" className="hover:underline">
          Terms of Service
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
