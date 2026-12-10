import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaWhatsapp, FaRegCopy } from "react-icons/fa";
import { contact } from "../data/ui";
import Title from "./Title";

const Contact = ({ t }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const links = [
    [FaEnvelope, contact.email, `mailto:${contact.email}`],
    [FaWhatsapp, contact.phoneLabel, contact.whatsapp],
    [FaGithub, "github.com/riyu13", contact.github],
  ];

  return (
    <section id="kontak">
      <Title>{t.contactTitle}</Title>
      <ul className="links">
        {links.map(([Icon, label, href], i) => (
          <motion.li
            key={href}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, type: "spring", damping: 14 }}
          >
            <motion.a href={href} target="_blank" rel="noreferrer" whileHover={{ x: 14 }} whileTap={{ scale: 0.97 }}>
              <Icon /> {label}
            </motion.a>
          </motion.li>
        ))}
      </ul>
      <div className="actions">
        <button className="btn solid" onClick={copy}>
          <FaRegCopy /> {copied ? t.copied : t.copy}
        </button>
        <a className="btn" href="#top">{t.top}</a>
      </div>
      <footer>{t.from}</footer>
    </section>
  );
};

export default Contact;
