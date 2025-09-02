let DB = [];
export default function handler(req,res){
  if(req.method==='POST'){
    DB.push({id:DB.length+1,...req.body});
    return res.status(201).json({ok:true});
  }
  res.status(200).json(DB);
}