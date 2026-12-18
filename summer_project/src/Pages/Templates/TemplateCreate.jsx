import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../Components/Layouts/Sidebar.jsx";
import TopNav from "../../Components/Layouts/TopNav.jsx";
import Editor from "../../Components/Layouts/Editor.jsx";
import NavbarTemplate from "../../Components/Layouts/NavbarTemplate.jsx";
import { apiClient } from "../../utils/api";


const TemplateCreate = () => {
  
  const [data, setData] = useState({
    editorData: "", 
    navbarData: "", 
  });

  const navigate = useNavigate(); 

  const handleEditorDataChange = (editorData) => {
    setData((prevData) => ({ ...prevData, editorData }));
  };

  const handleNavbarDataChange = (navbarData) => {
    setData((prevData) => ({ ...prevData, navbarData }));
  };

  const postData = async () => {

    try {

      // forbidden then complete
      
      const postData = {
        TName: data.navbarData, 
        TContent: data.editorData 
      };

      const response = await apiClient.post(`/templates`, postData);

      console.log("Template Created successfully:", response.data);
      alert("Template Created successfully!");
      navigate('/template');
      
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  return (
    <div>
      <Sidebar />
      <TopNav />
      <div className="mt-16">
        <NavbarTemplate onDataChange={handleNavbarDataChange} onPost={postData} />
        <Editor onDataChange={handleEditorDataChange} />
      </div>
    </div>

  );
};

export default TemplateCreate;