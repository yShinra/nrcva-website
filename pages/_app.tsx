import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>NRCVA — Pénzügyi és karrier stabilitás professzionálisan</title>
        <meta name="description" content="NRCVA: tőkeépítési és karrier stratégia, támogatások, üzleti és karrier tanácsadás." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
