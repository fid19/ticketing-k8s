import {headers} from 'next/headers'
import axios from 'axios'

export const getData = async () => {
    const headersList = await headers();
    const uri = 'http://ingress-nginx-controller.ingress-nginx.svc.cluster.local/api/users/currentuser'
    const newUrl = new URL(uri)
    const { data } = await axios.get(newUrl, {
        headers: [...headersList]
    }).catch((e) => {
        console.error(e)
        throw new Error('Error fetching data')
    })

    return data
}