
// Login page, e.g. src/app/sign-in.tsx
"use client"
import RedirectIfAuthenticated from '@/components/auth/RedirectIfAuthenticated';
import SignInComponent from '@/components/auth/sign-in';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Descope } from '@descope/nextjs-sdk';
import { SparkleIcon, Sparkles } from 'lucide-react';
// you can choose flow to run from the following without `flowId` instead
// import { SignInFlow, SignUpFlow, SignUpOrInFlow } from '@descope/nextjs-sdk'

const Page = () => {
	return (
        <main className="flex items-center justify-center min-h-svh app-shell-bg px-6 py-10">

            <Card className="w-full max-w-md border border-border/70 bg-card/70 shadow-none ring-1 ring-border/50">
                <CardHeader className='items-center text-center '>

                    <div className='flex items-center justify-center mb-2 size-12 rounded-2xl bg-primary text-primary-foreground '>
                        <Sparkles className='size-5'/>
                    </div>

                    <CardTitle className='font-heading text-3xl  font-semibold tracking-tight'>
                        Meeting Assistant
                    </CardTitle>

                    <CardDescription className='text-muted-foreground leading-relaxed font-base '>
                        Sign in to connect calendar and start scheduling with your agent    
                    </CardDescription>
                </CardHeader>
                <RedirectIfAuthenticated>
                    <SignInComponent />
                </RedirectIfAuthenticated>
            </Card>



        </main>
		
	);
};

export default Page;