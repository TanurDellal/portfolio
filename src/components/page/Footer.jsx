const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer>
      <p>&copy; {currentYear} Tanur Dellal. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
