import { Element } from "react-scroll";
import cartoon from "../../assets/cartoon.png";
const About = () => {
  return (
    <Element name="about" className="bg-[#44266c] py-5 ltab:py-10">
      <div className="container mx-auto  ">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center  ltab:gap-8">
          <div className="max-w-lg">
            <h2 className="text-3xl px-2 font-serif font-extrabold text-[#DCCFED] sm:text-4xl">
              About Me
            </h2>
            <p className="pt-2  px-3 text-[#DCCFED] ">
              Hello 👋, I’m Vishnu Mevada
              I am a Front-End Developer with 4+ years of experience building high-performance, scalable, and user-friendly web applications.
              My core expertise includes ReactJS, Angular, TypeScript, JavaScript, Redux, HTML, CSS, and Material UI, with additional experience in Next.js and basic Node.js.

              I focus on writing clean, maintainable code, improving performance, and creating seamless user experiences that align with business goals.
            </p>
          </div>
          <div className="mt-3 md:mt-0">
            <img
              src={cartoon}
              alt="About Us Image"
              className="object-cover rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </Element>
  );
};

export default About;
