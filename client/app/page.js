import { getData } from "./lib/get-data";


export default async function Page () {

    const data = await getData();
    const {currentUser} = data

    return(
       
        currentUser ? <div>Welcome {currentUser.email}</div> : <div>You are not signed in
            </div>
       
    )
} 