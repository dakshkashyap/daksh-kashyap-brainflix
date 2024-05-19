import CommentItem from "../CommentItem/CommentItem";
import "./CommentList.scss";

//delete function
const handleOnClickDelete = function (commentId) {
  axios
    .delete(`${api}videos/${selectedVideo.id}/comments/${commentId}`)
    .then(() => {
      getVideo(selectedVideo.id);
    })
    .catch((error) => {
      console.log(error);
    });
};

function CommentList({ commentArr, handleOnClickDelete }) {
  return (
    <ul className="conversation__list">
      {commentArr &&
        commentArr.map((comment) => (
          <CommentItem
            key={comment.id}
            videoId={comment.id}
            name={comment.name}
            time={comment.timestamp}
            comment={comment.comment}
            handleOnClickDelete={handleOnClickDelete}
          />
        ))}
    </ul>
  );
}

export default CommentList;
