import "./HomePage.scss";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MainVideo from "../../components/MainVideo/MainVideo";
import MainVideoInfo from "../../components/MainVideoInfo/MainVideoInfo";
import CommentForm from "../../components/CommentForm/CommentForm";
import CommentList from "../../components/CommentList/CommentList";
import VideoList from "../../components/VideoList/VideoList";

export const api = "http://localhost:5050/";

function HomePage() {
  const [videoList, setVideoList] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isNewVideoSelected, setIsNewVideoSelected] = useState(false);
  const { videoId } = useParams();

  //render items once
  useEffect(() => {
    //get video list
    function getVideos() {
      axios
        .get(`${api}videos`)
        .then((response) => {
          setVideoList(response.data);
          setIsNewVideoSelected(true);
        })
        .catch(() => {
          console.error("Error fetching videos:", error);
        });
    }

    getVideos();
  }, []);

  //getting selected video data
  const getVideo = useCallback((videoId) => {
    axios
      .get(`${api}videos/${videoId}`)
      .then((res) => {
        setSelectedVideo(res.data);
      })
      .catch(() => {
        console.error("Error fetching videos:", error);
      });
  }, []);

  //window scroll for video list
  const handleVideoClick = useCallback(() => {
    setIsNewVideoSelected(true);
  }, []);
  useEffect(() => {
    if (isNewVideoSelected) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsNewVideoSelected(false);
    }
  }, [isNewVideoSelected]);

  //fetch video data based on id
  useEffect(() => {
    let id = videoId || videoList[0]?.id;
    if (id) {
      getVideo(id);
    }
  }, [videoList, getVideo, videoId]);

  return (
    <>
      {selectedVideo && <MainVideo poster={selectedVideo.image} />}
      <div className="app-container">
        <div className="app-wrapper">
          {selectedVideo && <MainVideoInfo activeVideo={selectedVideo} />}
          {selectedVideo && (
            <CommentForm
              commentNum={selectedVideo}
              handleOnSubmit={handleOnSubmit}
            />
          )}
          {selectedVideo && (
            <CommentList
              commentArr={selectedVideo.comments.sort(
                (a, b) => b.timestamp - a.timestamp
              )}
              handleOnClickDelete={handleOnClickDelete}
            />
          )}
        </div>
        {selectedVideo && videoList && (
          <VideoList
            videoData={videoList}
            id={selectedVideo.id}
            onClick={handleVideoClick}
          />
        )}
      </div>
    </>
  );
}

export default HomePage;
