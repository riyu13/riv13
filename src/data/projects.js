import y1 from "../assets/images/gambar.png";
import y2 from "../assets/images/gambar2.png";
import y3 from "../assets/images/gambar3.png";
import y4 from "../assets/images/gambar4.png";
import y5 from "../assets/images/gambar5.png";
import y6 from "../assets/images/gambar6.png";
import m1 from "../assets/images/gambar.jpg";
import m2 from "../assets/images/gambar2.jpg";
import m3 from "../assets/images/gambar3.jpg";
import m4 from "../assets/images/gambar4.jpg";
import m5 from "../assets/images/gambar5.jpg";

export const projects = [
  {
    name: "LPK Yukimaga Surakarta",
    stack: ["ReactJS", "Bulma", "Node"],
    images: [y1, y2, y3, y4, y5, y6],
    links: [
      ["Frontend", "https://github.com/riyu13/frontend"],
      ["Backend", "https://github.com/riyu13/backend"],
    ],
  },
  {
    name: "Mitra Tani",
    stack: ["ReactJS", "Vite", "Tailwind CSS", "Laravel"],
    images: [m1, m2, m3, m4, m5],
    links: [["Fullstack", "https://github.com/riyu13/mitra_tani_laravel"]],
  },
];
