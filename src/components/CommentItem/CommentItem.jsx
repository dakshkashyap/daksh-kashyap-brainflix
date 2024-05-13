import "./CommentItem.scss";
import { timeStampConverter } from "../../Utilities/TimeConverter";

const CommentItem = function ({
  name,
  time,
  comment,
  videoId,
  handleOnClickDelete,
}) {
  return (
    <li className="conversation__item">
      <div className="conversation__comment-avatar" alt="user avatar" />
      <div className="conversation__container">
        <div className="conversation__name-date">
          <p className="conversation__name">{name}</p>
          <p className="conversation__date">{timeStampConverter(time)}</p>
        </div>
        <p className="conversation__comment">{comment}</p>
        <button
          className="conversation__delete-btn"
          onClick={() => {
            handleOnClickDelete(videoId);
          }}
        >
          Remove
        </button>
      </div>
    </li>
  );
};

export default CommentItem;
