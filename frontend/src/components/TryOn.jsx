// import React, { useState } from "react";
// import axios from "axios";
// import { useLocation } from "react-router-dom";

// const TryOn = () => {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState("");
//   const [result, setResult] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showFull, setShowFull] = useState(false);

//   const location = useLocation();
//   const clothImage = location.state?.clothImage;

//   console.log("clothImage:", clothImage);

//   // ---------------- IMAGE UPLOAD ----------------
//   const handleImage = (e) => {
//     const file = e.target.files[0];
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   // ---------------- POLLING ----------------
//   const checkStatus = async (id) => {
//     try {
//       const res = await axios.get(
//         `https://platform.fitroom.app/api/tryon/v2/tasks/${id}`,
//         {
//           headers: {
//             "X-API-KEY": import.meta.env.VITE_FITROOM_API_KEY,
//           },
//         }
//       );

//       console.log("STATUS:", res.data);

//       if (res.data.status === "COMPLETED") {
//         setResult(res.data.download_signed_url);
//         setLoading(false);
//       } else if (res.data.status === "FAILED") {
//         setLoading(false);
//         alert("Try-On Failed");
//       } else {
//         setTimeout(() => checkStatus(id), 2000);
//       }
//     } catch (err) {
//       console.log(err);
//       setLoading(false);
//     }
//   };

//   // ---------------- GENERATE ----------------
//   const generateTryOn = async () => {
//     if (!image || !clothImage) {
//       alert("Please upload image");
//       return;
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       formData.append("personImage", image);
//       formData.append("clothImage", clothImage);

//       const response = await axios.post(
//         "http://localhost:4000/api/tryon/virtual-tryon",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       console.log("TASK CREATED:", response.data);

//       const taskId = response.data.task.task_id;

//       checkStatus(taskId);
//     } catch (error) {
//       console.log(error);
//       setLoading(false);
//     }
//   };

//   // ---------------- UI ----------------
//   return (
//     <div className="flex flex-col items-center gap-5 p-10">

//       <h1 className="text-3xl font-bold">
//         AI Virtual Try-On
//       </h1>

//       <input type="file" onChange={handleImage} />

//       {/* PREVIEW */}
//       {preview && (
//         <img
//           src={preview}
//           alt="preview"
//           className="w-60 rounded-lg shadow-lg"
//         />
//       )}

//       {/* BUTTON */}
//       <button
//         onClick={generateTryOn}
//         className="bg-black text-white px-6 py-3 rounded-lg"
//       >
//         Generate Try-On
//       </button>

//       {/* LOADING */}
//       {loading && (
//         <p className="text-lg">
//           Generating AI Image... ⏳
//         </p>
//       )}

//       {/* RESULT */}
//       {result && (
//         <div className="flex flex-col items-center gap-4">

//           {/* IMAGE */}
//           <img
//             src={result}
//             alt="AI Result"
//             className="rounded-xl w-72 shadow-xl cursor-pointer"
//             onClick={() => setShowFull(true)}
//           />

//           {/* BUTTONS */}
//           <div className="flex gap-4">

//             <button
//               onClick={() => setShowFull(true)}
//               className="bg-blue-600 text-white px-4 py-2 rounded-lg"
//             >
//               View Full Screen
//             </button>

//             <a
//               href={result}
//               download="tryon-result.png"
//               className="bg-green-600 text-white px-4 py-2 rounded-lg"
//             >
//               Download Image
//             </a>

//           </div>
//         </div>
//       )}

//       {/* FULL SCREEN MODAL */}
//       {showFull && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
//           onClick={() => setShowFull(false)}
//         >
//           <img
//             src={result}
//             alt="Full View"
//             className="max-w-[90%] max-h-[90%] rounded-lg"
//           />
//         </div>
//       )}

//     </div>
//   );
// };

// export default TryOn;

 import React, { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const TryOn = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const location = useLocation();
  const clothImage = location.state?.clothImage;

  console.log("clothImage:", clothImage);

  // ---------------- IMAGE UPLOAD ----------------
  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // ---------------- POLLING ----------------
  const checkStatus = async (id) => {
    try {
      const res = await axios.get(
        `https://platform.fitroom.app/api/tryon/v2/tasks/${id}`,
        {
          headers: {
            "X-API-KEY": import.meta.env.VITE_FITROOM_API_KEY,
          },
        }
      );

      console.log("STATUS:", res.data);

      if (res.data.status === "COMPLETED") {
        setResult(res.data.download_signed_url);
        setLoading(false);
      } else if (res.data.status === "FAILED") {
        setLoading(false);
        alert("Try-On Failed");
      } else {
        setTimeout(() => checkStatus(id), 2000);
      }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  // ---------------- GENERATE ----------------
  const generateTryOn = async () => {
    if (!image || !clothImage) {
      alert("Please upload image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("personImage", image);
      formData.append("clothImage", clothImage);

      const response = await axios.post(
        "http://localhost:4000/api/tryon/virtual-tryon",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("TASK CREATED:", response.data);

      const taskId = response.data.task.task_id;

      checkStatus(taskId);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="flex flex-col items-center gap-5 p-10">

      <h1 className="text-3xl font-bold">
        AI Virtual Try-On
      </h1>

      <input type="file" onChange={handleImage} />

      {/* PREVIEW */}
      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-60 rounded-lg shadow-lg"
        />
      )}

      {/* BUTTON */}
      <button
        onClick={generateTryOn}
        className="bg-black text-white px-6 py-3 rounded-lg"
      >
        Generate Try-On
      </button>

      {/* LOADING */}
      {loading && (
        <p className="text-lg">
          Generating AI Image... ⏳
        </p>
      )}

      {/* RESULT */}
      {result && (
        <div className="flex flex-col items-center gap-4">

          {/* IMAGE */}
          <img
            src={result}
            alt="AI Result"
            className="rounded-xl w-72 shadow-xl cursor-pointer"
            onClick={() => setShowFull(true)}
          />

          {/* BUTTONS */}
          <div className="flex gap-4">

            <button
              onClick={() => setShowFull(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              View Full Screen
            </button>

            <a
              href={result}
              download="tryon-result.png"
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Download Image
            </a>

          </div>
        </div>
      )}

      {/* FULL SCREEN MODAL */}
      {showFull && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setShowFull(false)}
        >
          <img
            src={result}
            alt="Full View"
            className="max-w-[90%] max-h-[90%] rounded-lg"
          />
        </div>
      )}

    </div>
  );
};

export default TryOn;