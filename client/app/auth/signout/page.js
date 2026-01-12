'use client'

import { useEffect } from "react";
import useRequestHook from "../../../hooks/use-request";
import { useRouter } from 'next/navigation'

export default function SignOut() {
    const router = useRouter()

    const { doRequest } = useRequestHook({url: '/api/users/signout', body: null, method: 'get', onSuccess: async () => 
        router.push('/')
    })

    useEffect(() => {
        doRequest()
    }, [])

    return <div>
        Signing you out...
    </div>
}