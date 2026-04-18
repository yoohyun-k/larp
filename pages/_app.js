import Head from "next/head";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>larp.ai — Fake it till you make content</title>
        <meta name="description" content="AI-powered aspirational content for creators. Generate luxury scenes, cinematic edits, and over-the-top flex content." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html,
        body {
          background: #08080c;
          color: #fff;
          font-family: "DM Sans", sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          overflow-x: hidden;
        }
        ::selection {
          background: rgba(167, 139, 250, 0.3);
        }
        textarea:focus {
          border-color: rgba(167, 139, 250, 0.3) !important;
          outline: none;
        }
        button {
          font-family: "DM Sans", sans-serif;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 3px;
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.12;
          }
          100% {
            transform: scale(1.15);
            opacity: 0.2;
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        input[type="range"] {
          accent-color: #a78bfa;
        }
        a {
          color: inherit;
          text-decoration: none;
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
