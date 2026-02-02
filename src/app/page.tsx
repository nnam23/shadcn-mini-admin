"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


type DataDk = {
  ten: string
  email: string
  matKhau: string
}

export default function Home() {
  const [loi, setLoi] = useState<{
    ten?: string
    email?: string
    matKhau?: string
  }>({})

  const [danhSach, setDanhSach] = useState<DataDk[]>([])

  function onclickSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const ten = formData.get("ten")?.toString().trim()
    const email = formData.get("email")?.toString().trim()
    const matKhau = formData.get("matkhau")?.toString().trim()

    const loiMoi: typeof loi = {}

    if (!ten) loiMoi.ten = "không được để trống tên"
    if (!email) loiMoi.email = "không được để trống email"
    if (!matKhau) loiMoi.matKhau = "không được để trống mật khẩu"

    if (Object.keys(loiMoi).length > 0) {
      setLoi(loiMoi)
      return
    }

    setLoi({})

    
    setDanhSach((cu) => [
      ...cu,
      { ten: ten!, email: email!, matKhau: matKhau! },
    ])

    
    e.currentTarget.reset()
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-8">
      
      <form
        onSubmit={onclickSubmit}
        className="space-y-4 border rounded-lg p-6"
      >
        <h1 className="text-xl font-semibold">Form</h1>

        <div className="space-y-1">
          <Label htmlFor="ten">Tên</Label>
          <Input id="ten" name="ten" />
          {loi.ten && <p className="text-sm text-red-500">{loi.ten}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" />
          {loi.email && <p className="text-sm text-red-500">{loi.email}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="matkhau">Mật khẩu</Label>
          <Input id="matkhau" name="matkhau" type="password" />
          {loi.matKhau && (
            <p className="text-sm text-red-500">{loi.matKhau}</p>
          )}
        </div>

        <Button type="submit" className="w-full">
          Gửi đi
        </Button>
      </form>

      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Mật khẩu</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {danhSach.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center text-muted-foreground"
              >
                Chưa có dữ liệu
              </TableCell>
            </TableRow>
          )}

          {danhSach.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.ten}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.matKhau}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
