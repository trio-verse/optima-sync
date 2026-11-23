// "use client";

// import { useState, useRef, useEffect } from "react";
// import {
//   Pencil,
//   Building2,
//   Mail,
//   Phone,
//   MapPin,
//   FileText,
//   Loader2,
//   X,
// } from "lucide-react";
// import { Organization, OrganizationRequest } from "@/types";
// import useOrganizatoinStore from "@/hooks/useOrganization";
// import { error } from "node:console";


// interface OrganisationFormProps {
//   initialData?: Organization;
//   onSubmit: (data: OrganizationRequest) => void | Promise<void>;
// }
// export default function OrganisationForm(props: OrganisationFormProps) {
//   const { isLoading,isUpdate, createOrganization, updateOrganization } =
//     useOrganizatoinStore(props.initialData.id);

//   const [formData, setformData] = useState<OrganizationRequest>({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     description: "",
//   });


//   const supportedCountryCodes = ["+971", "+966", "+961", "+963", "+962"];
//   const countryFlags = {
//     "+971": "🇦🇪",
//     "+966": "🇸🇦",
//     "+961": "🇱🇧",
//     "+963": "🇸🇾",
//     "+962": "🇯🇴",
//   };

//   useEffect(() => {
//     if (props.initialData && Object.keys(props.initialData).length > 0) {
//       let extractedCode = "+963";
//       let rawPhone = props.initialData.phone_number;

//       if (rawPhone) {
//         for (const code of supportedCountryCodes) {
//           if (rawPhone.startsWith(code)) {
//             extractedCode = code;
//             rawPhone = rawPhone.replace(code, "");
//             break;
//           }
//         }
//       }

//       setformData({
//         name: props.initialData.name || "",
//         email: props.initialData.email || "",
//         phone: rawPhone,
//         address: props.initialData.address || "",
//         description: props.initialData.description || "",
//       });

//     }
//   }, [props.initialData]);


//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setformData((prev) => ({ ...prev, [name]: value }));

//   const handleOrganizationSubmit = (data) => {
//     if (isUpdate && props.initialData) {
//       updateOrganization(data);
//     } else {
//       createOrganization(data);
//     }
//   };

//   const inputClass = (hasError) =>
//     `w-full text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none transition-all duration-200 border ${
//       isUpdate
//         ? "bg-slate-50/80 border-slate-200 text-slate-500 cursor-not-allowed"
//         : "bg-white border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 hover:border-slate-300"
//     } ${hasError ? "border-rose-300 bg-rose-50/20 text-rose-900" : ""}`;

//   const labelClass =
//     "text-slate-600 font-semibold text-xs flex items-center gap-1.5 mb-1";

//   const content = (
//     <div className="w-full">
//       <div className="w-full mb-6">
//         <div className="flex items-start justify-between gap-4">
//           <div>
//             <h1 className="text-slate-900 font-bold text-xl tracking-tight">
//               {isUpdate ? "Organisation Profile" : "Create Organisation"}
//             </h1>
//             <p className="text-slate-500 text-xs mt-0.5">
//               {isUpdate ? "Update" : "Create"} your organization details
//               and public information.
//             </p>
//           </div>

//           {isUpdate && (
//             <button
//               type="button"
//               onClick={() => setCanEdit((prev) => !prev)}
//               className={`px-3 py-1.5 text-xs font-medium rounded-xl transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer ${
//                 canEdit
//                   ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
//                   : "bg-blue-50 text-blue-600 hover:bg-blue-100"
//               }`}
//             >
//               {canEdit ? (
//                 <>
//                   <X className="w-3.5 h-3.5" /> Cancel
//                 </>
//               ) : (
//                 <>
//                   <Pencil className="w-3.5 h-3.5" /> Edit
//                 </>
//               )}
//             </button>
//           )}
//         </div>
//       </div>



//       <form
//         onSubmit={handleOrganizationSubmit}
//         className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
//         noValidate
//       >
//         <div className="flex flex-col">
//           <label className={labelClass}>
//             <Building2 className="w-3.5 h-3.5 text-slate-400" /> Organisation
//             Name
//           </label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Optima Solutions"
//             className={inputClass(error.name)}
//           />
//           {error.name && (
//             <span className="text-rose-500 text-[10px] mt-1 font-medium">
//               {error.name}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col">
//           <label className={labelClass}>
//             <Mail className="w-3.5 h-3.5 text-slate-400" /> Email Address
//           </label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="info@optima-sync.com"
//             className={inputClass(error.email)}
//           />
//           {error.email && (
//             <span className="text-rose-500 text-[10px] mt-1 font-medium">
//               {error.email}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col">
//           <label className={labelClass}>
//             <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone Number
//           </label>
//           <div
//             className={`flex items-center rounded-xl w-full border text-xs overflow-hidden transition-all ${
//               isInputDisabled
//                 ? "bg-slate-50/80 border-slate-200 text-slate-500 cursor-not-allowed"
//                 : "bg-white border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10 hover:border-slate-300"
//             } ${error.phone ? "border-rose-300 bg-rose-50/20" : ""}`}
//           >
//             <select
//               className="bg-slate-50 border-r border-slate-200 outline-none h-full px-2 py-2.5 text-slate-700 disabled:cursor-not-allowed"
//               name="orgCountryCode"
//                 value={formData.phone}
//               onChange={handleChange}
//             >
//               {supportedCountryCodes.map((code) => (
//                 <option key={code} value={code}>
//                   {countryFlags[code]} {code}
//                 </option>
//               ))}
//             </select>

//             <input
//               type="tel"
//               name="phone"
//                 value={formData.phone || ""}
//               onChange={handleChange}
//               // placeholder={getPhonePlaceholder()}
//               className="outline-none px-3 py-2.5 w-full bg-transparent text-slate-800 disabled:cursor-not-allowed"
//             />
//           </div>
//           {error.phone && (
//             <span className="text-rose-500 text-[10px] mt-1 font-medium">
//               {error.phone}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col">
//           <label className={labelClass}>
//             <MapPin className="w-3.5 h-3.5 text-slate-400" /> Location / Address
//           </label>
//           <input
//             type="text"
//             name="address"
//             placeholder="City, Country"
//             onChange={handleChange}
//             value={formData.address}
//             className={inputClass(error.address)}
//           />
//           {error.address && (
//             <span className="text-rose-500 text-[10px] mt-1 font-medium">
//               {error.address}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col sm:col-span-2">
//           <label className={labelClass}>
//             <FileText className="w-3.5 h-3.5 text-slate-400" /> Description
//           </label>
//           <textarea
//             rows={3}
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             placeholder="Tell us more about your business fields..."
//             className={`${inputClass(error.description)} resize-none`}
//           />
//           {error.description && (
//             <span className="text-rose-500 text-[10px] mt-1 font-medium">
//               {error.description}
//             </span>
//           )}
//         </div>

//         <button
//           type="submit"
//           disabled={props.loading || isInputDisabled}
//           className="w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed sm:col-span-2 mt-2 flex items-center justify-center gap-2 cursor-pointer"
//         >
//           {props.loading && <Loader2 className="w-4 h-4 animate-spin" />}
//           {props.loading
//             ? "Saving..."
//             : isUpdate
//               ? "Save Changes"
//               : "Create Organisation"}
//         </button>
//       </form>
//     </div>
//   );

//   if (props.variant === "embedded") {
//     return content;
//   }

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-white">
//       <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20">
//         {content}
//       </div>
//     </div>
//   );
// }
