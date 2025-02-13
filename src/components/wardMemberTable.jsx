import React from "react";

const wardMembers = [
  { ward: 1, name: "Sandhya W/o Dalveer Singh", gender: "Female", maritalStatus: "Married", dob: "19xx", mobile: "97xxxxxxxx", caste: "SC", occupation: "House Wife" },
  { ward: 2, name: "Shashi Devi W/o Brijpal Singh", gender: "Female", maritalStatus: "Married", dob: "19xx", mobile: "96xxxxxxxx", caste: "Gen", occupation: "House Wife" },
  { ward: 3, name: "Satendra Kumar S/o Pannalal", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "83xxxxxxxx", caste: "Gen", occupation: "Milkman" },
  { ward: 5, name: "Priyanka W/o Arvind", gender: "Female", maritalStatus: "Married", dob: "19xx", mobile: "87xxxxxxxx", caste: "Gen", occupation: "House Wife" },
  { ward: 6, name: "Surajpal Singh S/o Rishal", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "88xxxxxxxx", caste: "OBC", occupation: "E-rikshaw Driver" },
  { ward: 7, name: "Naresh S/o Soran", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "98xxxxxxxx", caste: "Gen", occupation: "Pvt Teacher" },
  { ward: 8, name: "Sunil Kumar S/o Rampal", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "78xxxxxxxx", caste: "SC", occupation: "Labour" },
  { ward: 9, name: "Sunil Kumar S/o Satveer Singh", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "63xxxxxxxx", caste: "Gen", occupation: "Farmer" },
  { ward: 10, name: "Rajeshwari Kumari D/o Chatarbhuj", gender: "Female", maritalStatus: "Single", dob: "19xx", mobile: "97xxxxxxxx", caste: "OBC", occupation: "Labour" },
  { ward: 11, name: "Suresh Singh S/o Ramchandra Singh", gender: "Male", maritalStatus: "Married", dob: "19xx", mobile: "98xxxxxxxx", caste: "Gen", occupation: "Farmer" },
];

const WardMembersTable = () => {
  return (
    <div className="overflow-x-auto p-4">
      <h2 className="text-red-600 text-2xl font-bold text-center mb-4">वार्ड सदस्य सूची ...</h2>
      <table className="min-w-full border border-red-500 text-left">
        <thead className="bg-gray-100">
          <tr className="border border-red-500">
            <th className="p-2 border border-red-500">वार्ड सं</th>
            <th className="p-2 border border-red-500">नाम</th>
            <th className="p-2 border border-red-500">स्त्री/पुरुष</th>
            <th className="p-2 border border-red-500">वैवाहिक स्तर</th>
            <th className="p-2 border border-red-500">जन्मतिथि</th>
            <th className="p-2 border border-red-500">मोबाइल</th>
            <th className="p-2 border border-red-500">जाति</th>
            <th className="p-2 border border-red-500">व्यवसाय</th>
            <th className="p-2 border border-red-500">अन्य विवरण</th>
          </tr>
        </thead>
        <tbody>
          {wardMembers.map((member, index) => (
            <tr key={index} className="border border-red-500 hover:bg-gray-200">
              <td className="p-2 border border-red-500">{member.ward}</td>
              <td className="p-2 border border-red-500">{member.name}</td>
              <td className="p-2 border border-red-500">{member.gender}</td>
              <td className="p-2 border border-red-500">{member.maritalStatus}</td>
              <td className="p-2 border border-red-500">{member.dob}</td>
              <td className="p-2 border border-red-500">{member.mobile}</td>
              <td className="p-2 border border-red-500">{member.caste}</td>
              <td className="p-2 border border-red-500">{member.occupation}</td>
              <td className="p-2 border border-red-500"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WardMembersTable;
