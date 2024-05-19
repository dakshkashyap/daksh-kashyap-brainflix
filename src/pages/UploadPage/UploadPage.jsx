import UploadLogo from "../../assets/Images/Upload-video-preview.jpg";
import "./UploadPage.scss";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const api = "http://localhost:5050/";
function Upload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleChangeTitle = (event) => {
    setTitle(event.target.value);
  };

  const handleChangeDescription = (event) => {
    setDescription(event.target.value);
  };

  const isFormValid = () => {
    return title !== "" && description !== "";
  };

  const handleOnClickHome = () => {
    navigate("/");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isFormValid()) {
      const newVideo = {
        title: title,
        description: description,
        image: "/images/image.jpg",
        views: 0,
        likes: 0,
        timestamp: Date.now(),
        channel: "Your Channel",
      };

      axios
        .post(`${api}videos`, newVideo)
        .then(() => {
          alert("Thank you for uploading!");
          handleOnClickHome();
        })
        .catch((error) => {
          console.error("Error uploading video:", error);
        });
    } else {
      alert("Please check your form.");
    }
  };

  return (
    <div>
      <h1 className="heading">Upload Video</h1>
      <div className="upload">
        <div className="upload__container">
          <p className="upload__text">video thumbnail</p>
          <form onSubmit={handleSubmit} className="upload__form">
            <div className="upload__desktop-wrap">
              <img
                className="upload__thumbnail"
                src={UploadLogo}
                alt="person-riding-bike"
              />
              <div className="upload__form-wrapper">
                <div className="upload__wrap">
                  <label className="upload__label">title your video</label>
                  <input
                    className="upload__input"
                    placeholder="Add a title to your video"
                    type="text"
                    name="title"
                    onChange={handleChangeTitle}
                    value={title}
                  />
                </div>
                <div className="upload__form-wrap">
                  <label className="upload__label">
                    add a video description
                  </label>
                  <textarea
                    className="upload__box"
                    placeholder="Add a description to your video"
                    name="description"
                    onChange={handleChangeDescription}
                    value={description}
                    cols="30"
                    rows="5"
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="upload__button-wrapper">
              <button className="upload__submit" type="submit">
                publish
              </button>
              <button
                onClick={handleOnClickHome}
                className="upload__cancel"
                type="button"
              >
                cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Upload;
