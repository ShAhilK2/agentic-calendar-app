"use client"
import { Descope } from '@descope/nextjs-sdk'
import { useRouter } from 'next/navigation'

const SignInComponent = () => {

	const router = useRouter();
  return (
    <div className="descope-wrap">
        <Descope
			flowId="sign-up-or-in"
			//  MEANS skip first screen (email input) and go directly to password input
			autoFocus="skipFirstScreen"
			onSuccess={() => {
				router.replace('/dashboard');
			}}
			onError={(event) => console.error('Could not logged in!', event.detail)}
			redirectAfterSuccess="/dashboard"
			// redirectAfterError="/error-page"
		/>
    </div>
  )
}

export default SignInComponent