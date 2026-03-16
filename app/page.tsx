import { Header } from "@/components/header"
import { Demo } from "@/components/demo"

export default function Home() {
  return (
    <>
      <Header />
      <div className="flex h-screen w-screen items-center justify-center">
        <Demo />
      </div>
    </>
  )
}
