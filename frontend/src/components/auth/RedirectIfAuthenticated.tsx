"use client"
import { useSession } from '@descope/nextjs-sdk/client'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Skeleton } from '../ui/skeleton'

const RedirectIfAuthenticated = ({children} : {children : React.ReactNode}) => {

    const router = useRouter()

    const { isAuthenticated,isSessionLoading } = useSession()


    useEffect(() => {
        if (isAuthenticated && !isSessionLoading) {
            router.replace('/dashboard')
        }
    }, [isAuthenticated, isSessionLoading, router])
    

    if(isSessionLoading || isAuthenticated) {
        return <div className="flex flex-col gap-3 py-8 items-center"> 
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-full" />
        </div>
    }


  return children
}

export default RedirectIfAuthenticated