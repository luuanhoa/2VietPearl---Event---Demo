import { useState } from "react";
import axios from "axios";

export default function Register(){
  const [name,setName] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    await axios.post('/api/register',{name});
    window.location.href = '/thanks?name=' + encodeURIComponent(name);
  };
  return (
    <form onSubmit={submit} className="p-8">
      <h1 className="text-2xl font-semibold text-vpBlue">Đăng ký tham dự</h1>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Họ tên" className="border p-2 block mt-4"/>
      <button className="mt-4 bg-vpAqua text-white px-4 py-2 rounded">Gửi</button>
    </form>
  );
}