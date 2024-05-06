import "./VideoItems.scss";

function VideoItem({ singleVideo, handleVideoClick }) {
  const { id, image, title, channel } = singleVideo;

  const handleClick = () => {
    handleVideoClick(id);
  };

  return (
    <li className="video__list-item" onClick={handleClick}>
      <img className="video__img" src={image} alt="video-list-item" />
      <div className="video__container">
        <p className="video__title">{title}</p>
        <p className="video__channel">{channel}</p>
      </div>
    </li>
  );
}

export default VideoItem;
