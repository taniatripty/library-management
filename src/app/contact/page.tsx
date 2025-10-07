

// "use client";

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";
// import { Mail, User, MessageSquare } from "lucide-react"; // for nice icons

// // Fix default marker icon issue
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: "/marker-icon-2x.png",
//   iconUrl: "/marker-icon.png",
//   shadowUrl: "/marker-shadow.png",
// });

// export default function ContactUs() {
//   return (
//     <section className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-20">
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
//         {/* Contact Form */}
//         <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
//           <h2 className="text-4xl font-bold mb-6 text-gray-900">
//             Get in <span className="text-indigo-600">Touch</span>
//           </h2>
//           <p className="text-gray-600 mb-8">
//             Have questions? Fill out the form and our team will get back to you shortly.
//           </p>
//           <form className="space-y-5">
//             {/* Name */}
//             <div className="relative">
//               <User className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="text"
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Name"
//               />
//             </div>
//             {/* Email */}
//             <div className="relative">
//               <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="email"
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Email"
//               />
//             </div>
//             {/* Message */}
//             <div className="relative">
//               <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
//               <textarea
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Message"
//                 rows={5}
//               ></textarea>
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>

//         {/* Leaflet Map */}
//         <div className="h-[500px] rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//           <MapContainer
//             center={[23.8741, 90.3983]} // Uttara, Dhaka
//             zoom={14}
//             scrollWheelZoom={true}
//             className="w-full h-full"
//           >
//             <TileLayer
//               attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />
//            <Marker position={[23.8741, 90.3983]}>
//   <Popup>
//     <div className="p-3 bg-white rounded-lg shadow-lg border border-indigo-500 text-center">
//       <h3 className="text-lg font-bold text-indigo-700">
//         📍 Library Management System
//       </h3>
//       <p className="text-gray-700 mt-1">Uttara, Dhaka</p>
//       <button
//         className="mt-3 bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-700 transition"
//       >
//         Get Directions
//       </button>
//     </div>
//   </Popup>
// </Marker>
//           </MapContainer>
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";
// import { Mail, User, MessageSquare } from "lucide-react";

// // Custom marker icons
// const mainOfficeIcon = new L.Icon({
//   iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // red marker
//   iconSize: [30, 45],
//   iconAnchor: [15, 45],
//   popupAnchor: [1, -34],
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
//   shadowSize: [45, 45],
// });

// const districtIcon = new L.Icon({
//   iconUrl: "https://cdn-icons-png.flaticon.com/512/252/252025.png", // blue marker
//   iconSize: [30, 45],
//   iconAnchor: [15, 45],
//   popupAnchor: [1, -34],
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
//   shadowSize: [45, 45],
// });

// // Districts data
// const districts = [
//   {
//     name: "Dhaka (Main Office)",
//     position: [23.8103, 90.4125],
//     isMain: true,
//     popupColor: "#FFCDD2", // light red
//   },
//   {
//     name: "Chittagong",
//     position: [22.3569, 91.7832],
//     popupColor: "#BBDEFB", // light blue
//   },
//   {
//     name: "Khulna",
//     position: [22.8456, 89.5403],
//     popupColor: "#C8E6C9", // light green
//   },
//   {
//     name: "Rajshahi",
//     position: [24.3636, 88.6241],
//     popupColor: "#FFF9C4", // light yellow
//   },
//   {
//     name: "Barisal",
//     position: [22.701, 90.3535],
//     popupColor: "#D1C4E9", // light purple
//   },
//   {
//     name: "Sylhet",
//     position: [24.8949, 91.8687],
//     popupColor: "#FFECB3", // light amber
//   },
//   {
//     name: "Rangpur",
//     position: [25.7439, 89.2752],
//     popupColor: "#B2EBF2", // light cyan
//   },
//   {
//     name: "Mymensingh",
//     position: [24.7471, 90.4203],
//     popupColor: "#F8BBD0", // light pink
//   },
// ];

// export default function ContactUs() {
//   return (
//     <section className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-20">
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
//         {/* Contact Form */}
//         <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
//           <h2 className="text-4xl font-bold mb-6 text-gray-900">
//             Get in <span className="text-indigo-600">Touch</span>
//           </h2>
//           <p className="text-gray-600 mb-8">
//             Have questions? Fill out the form and our team will get back to you shortly.
//           </p>
//           <form className="space-y-5">
//             {/* Name */}
//             <div className="relative">
//               <User className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="text"
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Name"
//               />
//             </div>
//             {/* Email */}
//             <div className="relative">
//               <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="email"
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Email"
//               />
//             </div>
//             {/* Message */}
//             <div className="relative">
//               <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
//               <textarea
//                 className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
//                 placeholder="Your Message"
//                 rows={5}
//               ></textarea>
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>

//         {/* Leaflet Map */}
//         <div className="h-[500px] rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//           <MapContainer
//             center={[23.8103, 90.4125]} // Center on Dhaka
//             zoom={7}
//             scrollWheelZoom={true}
//             className="w-full h-full"
//           >
//             <TileLayer
//               attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />
            
//             {districts.map(({ name, position, isMain, popupColor }, idx) => (
//               <Marker
//                 key={idx}
//                 position={position as [number, number]}
//                 icon={isMain ? mainOfficeIcon : districtIcon}
//               >
//                 <Popup>
//                   <div
//                     style={{
//                       backgroundColor: popupColor,
//                       padding: "8px",
//                       borderRadius: "6px",
//                       fontWeight: "bold",
//                       color: "#333",
//                       textAlign: "center",
//                       minWidth: "120px",
//                     }}
//                   >
//                     {name}
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>
//         </div>
//       </div>
//     </section>
//   );
// }
 "use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Mail, User, MessageSquare } from "lucide-react";
import { useState } from "react";

// Custom marker icons
const mainOfficeIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // red marker
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [1, -34],
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  shadowSize: [45, 45],
});

const districtIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/252/252025.png", // blue marker
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [1, -34],
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  shadowSize: [45, 45],
});

// Districts data
const districts = [
  {
    name: "Dhaka (Main Office)",
    position: [23.8103, 90.4125],
    isMain: true,
    popupColor: "#FFCDD2", // light red
  },
  { name: "Chittagong", position: [22.3569, 91.7832], popupColor: "#BBDEFB" },
  { name: "Khulna", position: [22.8456, 89.5403], popupColor: "#C8E6C9" },
  { name: "Rajshahi", position: [24.3636, 88.6241], popupColor: "#FFF9C4" },
  { name: "Barisal", position: [22.701, 90.3535], popupColor: "#D1C4E9" },
  { name: "Sylhet", position: [24.8949, 91.8687], popupColor: "#FFECB3" },
  { name: "Rangpur", position: [25.7439, 89.2752], popupColor: "#B2EBF2" },
  { name: "Mymensingh", position: [24.7471, 90.4203], popupColor: "#F8BBD0" },
];

export default function ContactUs() {
  const [message, setMessage] = useState("");

  // When marker is clicked or hovered, add location to message
  const handleLocationSelect = (location: string) => {
    setMessage(`I want to know more about services in ${location}`);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Get in <span className="text-indigo-600">Touch</span>
          </h2>
          <p className="text-gray-600 mb-8">
            Have questions? Fill out the form and our team will get back to you shortly.
          </p>
          <form className="space-y-5">
            {/* Name */}
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
                placeholder="Your Name"
              />
            </div>
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
                placeholder="Your Email"
              />
            </div>
            {/* Message */}
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
                placeholder="Your Message"
                rows={5}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Leaflet Map */}
        <div className="h-[500px] rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <MapContainer
            center={[23.8103, 90.4125]} // Center on Dhaka
            zoom={7}
            scrollWheelZoom={true}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {districts.map(({ name, position, isMain, popupColor }, idx) => (
              <Marker
                key={idx}
                position={position as [number, number]}
                icon={isMain ? mainOfficeIcon : districtIcon}
                eventHandlers={{
                  click: () => handleLocationSelect(name),
                  mouseover: () => handleLocationSelect(name),
                }}
              >
                <Popup>
                  <div
                    style={{
                      backgroundColor: popupColor,
                      padding: "8px",
                      borderRadius: "6px",
                      fontWeight: "bold",
                      color: "#333",
                      textAlign: "center",
                      minWidth: "120px",
                    }}
                  >
                    {name}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
