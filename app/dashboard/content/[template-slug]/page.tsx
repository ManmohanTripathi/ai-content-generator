"use client"
import React,{ use, useContext, useState } from 'react'
import FormSection from '../_components/FormSection'
import OutputSection from '../_components/OutputSection'
import { TEMPLATE } from '../../_components/TemplateListSection'
import Templates from '@/app/(data)/Templates'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { chatSession } from "@/utils/AIModels";
import { db } from '@/utils/db'
import { AIOutput } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import moment from "moment";
import { TotalUsageContext } from '@/app/(context)/TotalUsageContext'
import { useRouter } from 'next/navigation'
import { UserSubscriptionContext } from '@/app/(context)/UserSubscriptionContext';
import { UpdateCreditUsage } from '@/app/(context)/UpdateCreditUsage'



interface PROPS{
    params:Promise<{
    'template-slug': string
  }>
}

 function CreateNewContent(props:PROPS) {
  const {user} = useUser();
    const params = use(props.params)
    const [loading,setLoading]= useState(false);
    const [aiOutput, setAIOutput] = useState<string>('');
    const router = useRouter();
    const {totalUsage,setTotalUsage} = useContext(TotalUsageContext);
    const {userSubscription,setUserSubscription} = useContext(UserSubscriptionContext) ;
    const {updateCredit,setUpdateCredit} = useContext(UpdateCreditUsage);
/**
 * Used to generate context from AI
 * @param formData
 * @returns
 */


  const selectedTemplate = Templates.find(
    (item) => item.slug === params['template-slug']
  );

  const GenerateAIContent = async (formData: any) => {
    if(totalUsage >= 10000 && !userSubscription) {
      router.push('/dashboard/billing')
      return;
    }
  setLoading(true);

  const SelectedPrompt = selectedTemplate?.aiPrompt;
  const FinalAIPrompt = JSON.stringify(formData) + "," + SelectedPrompt;

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: FinalAIPrompt }),
    });
    const text = await res.text();
    
    if (!text) {
      console.error("Empty response from server");
      return;
    }
    const data = JSON.parse(text);
    if (!res.ok) {
      console.error("Error:", data.error);
      return;
    }

    console.log("Generated:", data.content);
    setAIOutput(data.content);

    await SaveInDb(
      formData,
      selectedTemplate?.slug,
      data.text||data.content || ""
    );
  } catch (error) {
    console.error("AI Error:", error);
  }
setUpdateCredit(Date.now());
  setLoading(false);
};
const SaveInDb= async(formData:any,slug:any,aiResp:string)=>{
  const result=await db.insert(AIOutput).values({
    formData:JSON.stringify(formData),
    templateSlug:slug ?? "",
    aiResponse:aiResp,
    createdBy:user?.primaryEmailAddress?.emailAddress?? "anonymous",
    createdAt: moment().format("DD/MM/YYYY"),
  })
}
  
    return (
        <div className='p-10'>
            <Link href={"/dashboard"}>
            <Button><ArrowLeft/> Back</Button>
            </Link>

    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 py-4'>
        {selectedTemplate && (
        <FormSection selectedTemplate={selectedTemplate} userFormInput={(v:any)=>GenerateAIContent(v)} loading={loading} />
      )}
        <div className='col-span-3'>
            <OutputSection aiOutput = {aiOutput}/>
        </div>
    </div>
    </div>
  )
}

export default CreateNewContent 