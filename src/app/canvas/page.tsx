'use client'

import CanvasViewer from "@/components/CanvasViewer/CanvasViewer"
import { useState } from "react"

export default function Page() {
  const [files, setFiles] = useState<FileList | null>(null);



  return (
    <div style={{ padding: '20px', outline: '2px solid red' }}>
      <center>
        <h1>RNACanvas Sandbox</h1>
      </center>
      <br />

      {(files && files.length > 0) && (
        <div style={{ display: "flex", justifyContent: "center", outline: "2px solid blue", marginTop: "50px", marginBottom: "50px" }}>
          <CanvasViewer files={files} />
        </div>
      )}
      
      <center style={{ bottom: '50px' }}>
        <input
          type="file"
          accept=".json"
          onChange={(e) => {
            setFiles(e.target.files)
          }}
          style={{ borderRadius: '30px', backgroundColor: 'gray', color: 'white', padding: '10px 20px', cursor: 'pointer', boxShadow: '2px 2px 10px rgba(0,0,0,0.2)' }}
        />
      </center>
    </div>
  )
}