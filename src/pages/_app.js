import '../globals.css';
import Navbar from '../components/Navbar';


export default function MyApp({ Component, pageProps }) {
  return (
    <>
    <html>
      <head>
        <title>My Next.js App</title>
      </head>
      <body>
        <Navbar/>
        <Component {...pageProps} />
      </body>
    </html>
  </>
  );
}
