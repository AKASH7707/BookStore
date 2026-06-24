import { faEdit } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { useState } from "react";
import { editProfile, getUserDetails } from "../services/AllApi";
import { toast } from "react-toastify";
import { baseUrl } from "../services/BaseUrl";

const EditProfile = () => {
  const [openModal, setOpenModal] = useState(false);
  const [preview, setPreview] = useState(
    "https://phlebotomycareertraining.com/wp-content/uploads/2023/11/default-avatar-photo-placeholder-icon-grey-vector-38519922-e1699300466746.jpg",
  );

  const [editData, setEditData] = useState({});

  const handleImgChange = (e) => {
    let img = e.target.files[0];
    setPreview(URL.createObjectURL(img));
    setEditData({...editData, proPic:img});
  };




    const fetchUserData = async () => {
        try {
            let apiResponse = await getUserDetails();
            if(apiResponse.status === 200) {
                setEditData(apiResponse.data);
                apiResponse.data.proPic.length>0 && setPreview(`${baseUrl}/uploads/${apiResponse.data.proPic}`);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong in the server");
        }
    }


    const onEditClick = async () => {
        try {
            
            let reqBody = new FormData;
            for (let key in editData) {
                reqBody.append(key, reqBody[key]);
            }
            let apiResponse = await editProfile(editData._id, editData);
            if (apiResponse.status === 200) {
                toast.success("Edited")
            } else {
                toast.error(apiResponse.response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong in the server");
        }
    }


  useEffect(() => {
    fetchUserData()
  }, []);


  return (
    <div>
      <button
        onClick={() => setOpenModal(true)}
        className="text-blue-600 px-5 py-2 hover:text-white hover:bg-blue-600 rounded text-xl border border-blue-600"
      >
        <FontAwesomeIcon icon={faEdit} />
        Edit
      </button>
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Terms of Service</ModalHeader>
        <ModalBody>
          <div className="space-y-6 text-center">
            <label htmlFor="editImg" className="flex justify-center">
              <img
                className="w-40 rounded-full"
                src={preview}
                alt="Edit Image"
              />
              <input
                onChange={(e) => handleImgChange(e)}
                hidden
                type="file"
                id="editImg"
              />
            </label>
            <div className="flex flex-col items-center gap-5">
              <input
                value={editData.userName}
                onChange={(e) =>
                  setEditData({ ...editData, userName: e.target.value })
                }
                className="bg-white p-3 w-60 rounded-2xl"
                placeholder="UserName"
                type="text"
              />
              <input
                onChange={(e) =>
                  setEditData({ ...editData, password: e.target.value })
                }
                className="bg-white p-3 w-60 rounded-2xl"
                placeholder="Password"
                type="text"
              />
              <textarea
                value={editData.bio}
                onChange={(e) =>
                  setEditData({ ...editData, bio: e.target.value })
                }
                className="bg-white p-3 rounded-2xl"
                cols={30}
                placeholder="Bio"
                type="text"
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => {
            onEditClick()
            setOpenModal(false)
          }}>Edit</Button>
          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Decline
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default EditProfile;
