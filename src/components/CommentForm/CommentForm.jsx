import React, { useState } from "react";
import "./CommentForm.scss";
import Avatar from "../../assets/Images/Mohan-muruge.jpg";

function CommentForm({ commentNum, handleOnSubmit }) {
  const [comment, setComment] = useState("");

  //clear text field and prevent default behaviour after submitting
  const handleSubmit = (event) => {
    event.preventDefault();
    handleOnSubmit(event);
    setComment("");
  };

  //comment submit
  const handleOnSubmit = (event) => {
    //newcomment object
    const newComment = {
      name: "You",
      comment: event.target.comment.value,
    };

    //if text box is empty alert error
    if (event.target.comment.value !== "") {
      axios
        .post(`${api}videos/${selectedVideo.id}/comments`, newComment)
        .then(() => {
          getVideo(selectedVideo.id);
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      alert("Please enter your comment");
    }
  };

  return (
    <>
      <div className="conversation">
        <p className="conversation__comment-number">
          {commentNum.comments.length} Comments
        </p>
      </div>
      <section className="conversation__wrapper">
        <img className="conversation__avatar" src={Avatar} alt="avatar" />
        <form className="conversation__form" onSubmit={handleSubmit}>
          <div className="conversation__title-box-container">
            <label className="conversation__title">join the conversation</label>
            <textarea
              className="conversation__box"
              placeholder="Add a new comment"
              name="comment"
              id="comment"
              cols="30"
              rows="5"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>
          <button className="conversation__button" type="submit">
            comment
          </button>
        </form>
      </section>
    </>
  );
}

export default CommentForm;
