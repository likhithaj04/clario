import React, { useState } from 'react'
import api from '../utils/api'
import { BsCloudUpload } from "react-icons/bs";
import { MdOutlineFileUpload } from "react-icons/md";
import { FaFileCsv } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { useDataSet } from './context/DatasetContext';


export default function UploadData() {

 const {
    setDataset,
    setParsedData,
    setAnalysis,
    // setReport,
    setEditedData
} = useDataSet();

   const navigate=useNavigate();

  const [file, setFile] = useState(null)

  const handleFile = (e) => {
    const selectedFile = e.target.files[0]

    console.log("Selected file:", selectedFile)

    setFile(selectedFile)

  }


  const handleSend = async (e) => {
    e.preventDefault()
    console.log("File in state:", file)

        if (!file) {
      alert("no upload file")
      return
    }
    const formData = new FormData()
    formData.append('dataset', file)
    console.log([...formData.entries()])

    try {
      const res = await api.post("/app/dataset", formData)

console.log("Full response:", res);
console.log("Response data:", res.data);

const result = res.data.data;

        setDataset(result.dataset);
        setParsedData(result.parsedData);
        setAnalysis(result.analysis);
        // setReport(result.report);

        setEditedData(result.parsedData);

        navigate("/app/dataset/workspace");

    }
    catch (err) {
      console.log(err);

    }

    setFile(null)

  }


  return (
    <div className="relative h-screen flex  gap-18 items-center justify-center px-4 py-6 overflow-hidden bg-linear-to-br from-[#436df5] via-[#4a519b] to-[#291d86]">
      <div className='text-white flex flex-col gap-8'>
        <h1 className='font-medium text-2xl'>Upload File</h1>
        <h2 className='font-bold text-5xl'>Turn Your Data into Insights</h2>
        <p className='font-light text-2xl'>Upload a csv, Json or XLSX file to get started with your analysis</p>
        <div>

        </div>
      </div>

      <form onSubmit={handleSend} >
<div className="w-120 h-70 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white bg-white/10 backdrop-blur-md shadow-lg text-white">

  <BsCloudUpload className="text-7xl" />

  <p>Drag and drop your files here</p>
  <p>Or</p>

  <input
  type="file"
  name="dataset"
  accept=".csv,.xlsx,.json,.pdf,.docx"
  onChange={handleFile}
  className="w-64 text-center text-sm file:mr-3 file:rounded-full file:border-0 file:bg-white/20 file:px-4 file:py-1 file:text-white"
/>

  <button
    type="submit"
    className="flex items-center gap-2 rounded-2xl bg-white px-8 py-2 text-black hover:cursor-pointer hover:bg-white/60"
  >
    <MdOutlineFileUpload className="text-2xl" />
    Upload
  </button>

</div>
      </form>

    </div>
  )
}
