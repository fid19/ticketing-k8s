'use client'

import axios from 'axios'
import {useState} from 'react';
import { revalidateHome } from '../app/actions/revalidate-home';


export default function useRequestHook ({url, method, body, onSuccess}) {
    const [errors, setErrors] = useState(null)

    const doRequest = async () => {
        
        try {
            setErrors(null)
            const response = await axios[method](url, body)

            if (onSuccess) {
                await revalidateHome()
                onSuccess(response.data)
            }

            return response.data;
        } catch (err) {
            console.error(err)
            setErrors(
                <div className="alert alert-danger">
                <ul className="my-0">
                    {
                    err.response?.data ? (err.response.data.errors.map((err, idx) => <li key={idx}>
                        {err.message}
                    </li>)) : err.message
                }
                </ul>
            </div>
            )
            throw err
        }
    }

    return {
        doRequest,
        errors
    }
}