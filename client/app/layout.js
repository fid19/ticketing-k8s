import 'bootstrap/dist/css/bootstrap.css';
import { getData } from './lib/get-data';
import Header from './components/header'


export default async function RootLayout({
    children
}) {

    const data = await getData();

    return (
        <html lang="en">
            <body className="antialiased">
                <Header currentUser={data.currentUser} />
                {children}
            </body>
        </html>
    )
}