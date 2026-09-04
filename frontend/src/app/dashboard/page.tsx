"use client"

import { Button } from "@/components/ui/button";
import { useDescope } from "@descope/nextjs-sdk/client"
import { useRouter } from "next/navigation";
import { useState } from "react";

const DashboardPage = () => {

  const sdk = useDescope();
  const router = useRouter()
  const [loggingOut,setLoggingOut] = useState(false)

  const handleLogOut = async () => {
    if(loggingOut) return;
    setLoggingOut(true)

    try {
      await sdk.logout()
      router.push("/sign-in")
      router.refresh()
    } catch (error) {
       setLoggingOut(false)
    }
 
   
  }

  return (
    <div>
      <Button onClick={handleLogOut} disabled={loggingOut}>
        {loggingOut ? "Logging out..." : "Logout"}
      </Button>
      DashboardPage
    </div>
  )
}

export default DashboardPage