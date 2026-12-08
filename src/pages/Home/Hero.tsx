import { assets } from "../../assets/assets";
import Button from "../../components/Button";

const Hero = () => {
  return (
    <div className="bg-[url('hero-bg.jpg')] bg-cover bg-center h-screen flex flex-col justify-center items-center">
      {/* hero-content */}
      <div className="flex flex-col text-white items-center justify-center space-y-5 pt-20 w-11/12 md:w-[60%] m-auto text-center">
        {/* rank tag */}
        <div className="flex items-center gap-1 bg-green-900 rounded-full px-3 py-1">
          <img src={assets.badge_ribbon} alt="Ribbon" className="size-5" />
          Top rate landscapes in UK
        </div>

        {/* write up */}
        <h1 className="text-4xl md:text-5xl font-bold">
          Transform Your Space <br /> into a Verdant Haven
        </h1>
        <p className="max-md:text-xl">
          Experience the art of landscaping with Oasis Landscaping. From
          imaginative designs to precise installations, we transform your space
          into a living oasis.
        </p>
        {/* hero buttons */}
        <div className="flex gap-5 justify-center mt-10">
          <Button variant="primary">Get Started</Button>
          <Button variant="outline">Our Services</Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
