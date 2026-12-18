
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../../Components/Layouts/Sidebar.jsx";
import TopNav from "../../../Components/Layouts/TopNav.jsx";
import Editor from "../../../Components/Layouts/Editor.jsx";
import NavbarTemplate from "../../../Components/Layouts/NavbarTemplate.jsx";
import { apiClient } from "../../../utils/api";

const BCCContentDetail = () => {
  const { TID } = useParams();
  const navigate = useNavigate();

  const [templateData, setTemplateData] = useState({
    TName: "",
    TContent: "",
  });

  useEffect(() => {
    const fetchTemplateData = async () => {
      try {
        const response = await apiClient.get(
          `/templates/${TID}`
        );
        const templateData = response.data.template[0];
        console.log(templateData)
        setTemplateData({
          TName: templateData.TName,
          TContent: templateData.TContent,
        });
      } catch (error) {
        console.error("Error fetching template data:", error);
      }
    };

    fetchTemplateData();
  }, [TID]);

  const handleEditorDataChange = (editorData) => {
    setTemplateData((prevData) => ({ ...prevData, TContent: editorData }));
  };

  const handleNavbarDataChange = (navbarData) => {
    setTemplateData((prevData) => ({ ...prevData, TName: navbarData }));
  };

  const updateTemplate = async () => {
    try {
      const putData = {
        TName: templateData.TName,
        TContent: templateData.TContent,
      };

      await apiClient.put(
        `/templates/${TID}`,
        putData
      );

      console.log("Template updated successfully!");
      alert("Template updated successfully!");
      navigate("/template");
    } catch (error) {
      console.error("Error updating template:", error);
    }
  };

  return (
    <div>
      <Sidebar />
      <TopNav />
      <div className="mt-16">
        {/* Pass data to Navbar and Editor */}
          <NavbarTemplate defaultName={templateData.TName} onDataChange={handleNavbarDataChange} onPost={updateTemplate} />
          <Editor defaultContent={templateData.TContent} onDataChange={handleEditorDataChange} />
      </div>
    </div>
  );
};

export default BCCContentDetail;