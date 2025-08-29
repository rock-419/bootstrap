import { Image } from "react-bootstrap";

const MainCard = ({
  coverImage,
  name,
  description,
  movieTime,
  imdbScore,
  category
}) => {
  return (
    <div className="border-2 border-b-black size-60 rounded-2xl">
        <div>
            <p src={category}></p>
        </div>
        <div>
            <Image className="=rounded-2xl flex justify-center"width={200} height={200} src={coverImage}/>
        </div>
        <div>
            <h4 className="size-4 font-black"src={name}></h4>
        </div>
        <div>
            <p src={description}></p>
        </div>
        <div>
            <p scr={movieTime}></p>
            <p src={imdbScore}></p>
        </div>
    </div>
  );
};
export default MainCard;