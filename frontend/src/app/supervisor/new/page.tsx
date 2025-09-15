'use client'
import { useEffect, useState } from 'react'
import { api } from '@/lib/axios'

type Template = { id:number; name:string; items:{id:number; item_text:string; required:boolean}[] }

export default function NewInspection(){
  const [tpl,setTpl] = useState<Template|null>(null)
  const [values,setValues] = useState<Record<number,'vi_pham'|'khong_vi_pham'>>({})

  useEffect(()=>{
    // hardcode template id 1 cho demo
    api.get('/templates/1').then(({data})=> setTpl(data))
  },[])

  async function save(){
    if(!tpl) return
    const item_results = tpl.items.map(i=>({ item_id:i.id, result: values[i.id] || 'khong_vi_pham' }))
    await api.post('/inspections', { template_id: tpl.id, item_results })
    alert('Đã lưu!')
  }

  return (
    <main className="p-6 space-y-3">
      <h1 className="text-xl font-semibold">Tạo đợt kiểm tra</h1>
      {!tpl? 'Đang tải...' : (
        <div className="space-y-2">
          {tpl.items.map(i=> (
            <div key={i.id} className="flex items-center gap-3">
              <span className="w-64">{i.item_text}</span>
              <select className="border rounded p-1" value={values[i.id]||'khong_vi_pham'} onChange={e=>setValues(v=>({...v,[i.id]: e.target.value as any}))}>
                <option value="khong_vi_pham">Không vi phạm</option>
                <option value="vi_pham">Vi phạm</option>
              </select>
            </div>
          ))}
          <button onClick={save} className="border rounded-xl px-4 py-2">Lưu</button>
        </div>
      )}
    </main>
  )
}