import { useRouter } from "next/router";
export default function Attendee(){
  const router = useRouter();
  const name = router.query.name || "Khách";
  return (
    <div className="p-8">
      <h1 className="text-2xl text-vpBlue">Xin chào {name}</h1>
      <p className="mt-2">Đây là dashboard Attendee cá nhân hóa.</p>
    </div>
  );
}