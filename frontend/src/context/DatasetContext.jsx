import  {useContext, createContext, useState } from 'react'

const DatasetContext=createContext()

export const DatasetProvider=({children}) =>{
    const [dataset,setDataset]=useState(null);
    const [parsedData, setParsedData] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [report, setReport] = useState(null);

      const [editedData, setEditedData] = useState(null);
    const [changeHistory, setChangeHistory] = useState([]);

        const clearDataset = () => {
        setDataset(null);
        setParsedData(null);
        setAnalysis(null);
        setReport(null);
        setEditedData(null);
        setChangeHistory([]);
    };


  return (
    <DatasetProvider
    value={{
        dataset,
                setDataset,
                parsedData,
                setParsedData,
                analysis,
                setAnalysis,
                report,
                setReport,
                editedData,
                setEditedData,
                changeHistory,
                setChangeHistory,
                clearDataset
    }}> {children} </DatasetProvider>
  )
};

export const useDataSet=()=>{
    return useContext(DatasetContext)
}

