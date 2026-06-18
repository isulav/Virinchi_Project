import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const MyCarousel = () => {
  return (
    <Carousel
      showThumbs={false}
      infiniteLoop
      autoPlay
      interval={3000}
      showStatus={false}
      className="w-full"
    >
      {/* Slide 1 */}
      <div className="h-[450px]">
        <img
          src="one.jpg"
          alt="slide 1"
          className="w-full h-full object-cover"
        />
        <p className="legend">Legend 1</p>
      </div>

      {/* Slide 2 */}
      <div className="h-[450px]">
        <img
          src="two.jpg"
          alt="slide 2"
          className="w-full h-full object-cover"
        />
        <p className="legend">Legend 2</p>
      </div>

      {/* Slide 3 */}
      <div className="h-[450px]">
        <img
          src="three.jpg"
          alt="slide 3"
          className="w-full h-full object-cover"
        />
        <p className="legend">Legend 3</p>
      </div>
    </Carousel>
  );
};

export default MyCarousel;