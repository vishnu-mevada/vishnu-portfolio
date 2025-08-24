import SingleProject from "./SingleProject";
import dearcows from "../../assets/dearcows.png";
import nextjsauth from "../../assets/nextjsauth.png";
import pcb from "../../assets/pcb.png";
import t2d2 from "../../assets/t2d2.png";
import segshop from "../../assets/segshop.png";
import blogimg from "../../assets/blogapp.png";
import { Element } from "react-scroll";

const Projects = () => {
  const projects = [
    {
      img: dearcows,
      name: "Dear Cows ",
      dec: "This eCommerce Platform for delivery partner and vendor to track orders.",
      topic: [
        "Login / Singup",
        "Place Order",
        "Admin Panel",
        "Cart Option",
        "Other...",
      ],
      link: "https://dearcows.com/account/login",
      codeLink: "#",
      techonology:
        " MEAN STACK, ANGULAR, NODEJS, PWA APP, OTHER...",
    },
    {
      img: nextjsauth,
      name: "Auth Demo NextJS ",
      dec: "Auth demo project using nextjs",
      topic: ["Login / Singup", "View Profile", "Update Profile", "Other..."],
      link: "https://nextjs-project-three-black.vercel.app/login",
      codeLink: "#",
      techonology:
        " NextJS , TAILWIND , OTHER...",
    },
    {
      img: pcb,
      name: "PCB Train ",
      dec: `This PCB Train platform for purchase pcb circuit online`,
      topic: [
        "User-friendly Interface",
        "Modern UI Components:",
        "Performance Optimization:",
        "Other...",
      ],
      link: "http://pcbtrain.txtech.co/",
      codeLink: "#",
      techonology: " ANGULAR, PHP LARAVEL, MATERIAL UI, OTHERS...",
    },
    {
      img: t2d2,
      name: "T2D2",
      dec: "T2D2 is a self-learning software platform that detects and classifies visible damage to structures and materials. T2D2 applies to the latest advances in AI specifically, deep learning for computer vision – to detect and localize damage by analyzing inspection images.",
      topic: [
        "Login / Singup",
        "Upload/Update site images for inspection",
        "Analize images",
        "Other...",
      ],
      link: "https://t2d2.ai/",
      codeLink: "#",
      techonology:
        " MEAN STACK , ANGULAR, NODEJS, TYPESCRIPT, LEAFLET MAP, OTHER...",
    },
    {
      img: segshop,
      name: "SEG Shop ",
      dec: `This SEG Shop eCommerce site showcases a modern, responsive design, featuring a wide selection of color products, easy navigation, and "Add to Cart" option.`,
      topic: [
        "Explore Color Products",
        "Responsive design",
        "Add to cart facality",
        "Other...",
      ],
      link: "https://shop.seg.swiss/#/home",
      codeLink: "#",
      techonology: " ANGULAR, PYTHON, BOOTSTRAP, RXJS",
    },
    {
      img: blogimg,
      name: "Blog App ",
      dec: `This is blog app to read tech artical using ReactJS`,
      topic: [
        "Explore Tech Artical",
        "Responsive design",
        "Other...",
      ],
      link: "#",
      codeLink: "#",
      techonology: " ReactJS, BOOTSTRAP",
    },
  ];

  return (
    <>
      <Element
        name="projects"
        className="flex flex-col  w-full justify-between  bg-[#44266c] py-5 ltab:py-10"
      >
        <h2 className="text-3xl text-center font-serif font-extrabold text-[#DCCFED] sm:text-4xl mb-6">
          Projects
        </h2>
        <div className="w-full px-3 ltab:px-5">
          {projects.map((obj, index) => {
            return (
              <SingleProject
                key={index}
                img={obj.img}
                name={obj.name}
                description={obj.dec}
                topic={obj.topic}
                link={obj.link}
                techonology={obj.techonology}
              />
            );
          })}
        </div>
      </Element>
    </>
  );
};

export default Projects;
