"use client";
import { Button } from "@/components/ui/button";
import RichTextEditor from "./RichTextEditor";
import { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";
import '@toast-ui/editor/dist/toastui-editor.css';

import dynamic from "next/dynamic";

interface props{
aiOutput:string
}



const Editor = dynamic(
  () => import("@toast-ui/react-editor").then(mod => mod.Editor),
  { ssr: false }
);

function OutputSection({aiOutput}:props) {
  const editorRef = useRef<any>(null);
  const [post, setPost] = useState("");
  useEffect(() => {
  if (!editorRef.current) return;

  const editorInstance = editorRef.current.getInstance();
  editorInstance.setMarkdown(aiOutput || "");
}, [aiOutput]);
  const onChange = (content: string) => {
    setPost(content);
    console.log(content);
  };
  const handleCopy = () => {
    if (!editorRef.current) return;
    const content = editorRef.current.getInstance().getMarkdown(); // ← was missing ()
    navigator.clipboard.writeText(content);
  };
  return (
    <div className="bg-white shadow-lg border rounded-lg">
    <div className="flex justify-between items-center p-5">
      <h2>YOur Result</h2>
      <Button onClick={handleCopy}><Copy/> Copy</Button>
    </div>
    <div >
      <Editor
      ref={editorRef}
    initialValue="hello react editor world!"
    initialEditType="wysiwyg"
    height ="600px"
    useCommandShortcut={true}
    onChange={()=>console.log(editorRef.current?.getInstance().getMarkdown())}
  />
    </div>
    </div>
  );
}

export default OutputSection