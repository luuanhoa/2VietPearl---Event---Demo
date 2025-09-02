import { useRouter } from "next/router";
import { useEffect } from "react";
export default function Thanks(){
  const router = useRouter();
  useEffect(()=>{
    setTimeout(()=> router.push('/dashboard/attendee?name='+router.query.name),1500);
  },[]);
  return <div className="p-8">Cảm ơn! Đang chuyển sang dashboard...</div>
}