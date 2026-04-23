"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { db } from "@/utils/db";  
import { AIOutput } from "@/utils/schema";
import { eq } from "drizzle-orm";
import { TEMPLATE } from "../_components/TemplateListSection";
import Templates from "@/app/(data)/Templates";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

export interface HISTORY {
  id: number;
  formData: string;
  aiResponse: string | null;
  templateSlug: string;
  createdBy: string;
  createdAt: string | null;
}

function History() {
  const { user } = useUser();
  const [historyList, setHistoryList] = useState<HISTORY[]>([]);

  useEffect(() => {
    if (user) fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    const result = await db
      .select()
      .from(AIOutput)
      .where(eq(AIOutput.createdBy, user?.primaryEmailAddress?.emailAddress!));
    setHistoryList(result as HISTORY[]);
  };

  const getTemplateName = (slug: string) => {
    const template = Templates.find((t) => t.slug === slug);
    return template;
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getWordCount = (text: string) => {
    return text?.trim().split(/\s+/).length ?? 0;
  };

  return (
    <div className="m-5 p-5 border rounded-lg bg-white">
      <h2 className="font-bold text-3xl">History</h2>
      <p className="text-gray-500">Search your previously generated AI content</p>

      {/* Table Header */}
      <div className="grid grid-cols-7 font-bold bg-secondary mt-5 py-3 px-3 gap-3">
        <h2 className="col-span-2">TEMPLATE</h2>
        <h2 className="col-span-2">AI RESP</h2>
        <h2>DATE</h2>
        <h2>WORDS</h2>
        <h2>COPY</h2>
      </div>

      {/* Table Rows */}
      {historyList.map((item, index) => {
        const template = getTemplateName(item.templateSlug);
        return (
          <div
            key={index}
            className="grid grid-cols-7 py-4 px-3 gap-3 border-b items-center"
          >
            {/* Template */}
            <div className="col-span-2 flex gap-2 items-center">
              {template?.icon && (
                <Image src={template.icon} alt="icon" width={25} height={25} />
              )}
              <span className="font-medium">{template?.name}</span>
            </div>

            {/* AI Response preview */}
            <div className="col-span-2 text-sm text-gray-600 line-clamp-3">
              {item.aiResponse}
            </div>

            {/* Date */}
            <div className="text-sm text-gray-500">
              {item.createdAt}
            </div>

            {/* Word count */}
            <div className="text-sm">
              {getWordCount(item.aiResponse ?? "")}
            </div>

            {/* Copy button */}
            <div>
              <Button
                variant="ghost"
                className="text-purple-600 hover:text-purple-800"
                onClick={() => handleCopy(item.aiResponse ?? "")}
              >
                <Copy className="w-4 h-4 mr-1" /> Copy
              </Button>
            </div>
          </div>
        );
      })}

      {historyList.length === 0 && (
        <div className="text-center text-gray-400 py-10">
          No history found. Start generating content!
        </div>
      )}
    </div>
  );
}

export default History;