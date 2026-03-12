import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://web-chat-demo.clearfeed.ai"),
  title: "ClearFeed Live Chat – Widget Demo",
  description:
    "Experience the ClearFeed web chat widget. Initiate chats and submit support requests directly from your website.",
  icons: {
    icon: "/cf-logo-round.png",
    apple: "/cf-logo-round.png",
  },
  openGraph: {
    title: "ClearFeed Live Chat – Widget Demo",
    description:
      "Experience the ClearFeed web chat widget in action.",
    images: ["/cf-logo-round.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}

        {/* ClearFeed Chat Widget */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var s = document.createElement('script');
                s.src = 'https://cdn.clearfeed.app/chat-widget.js';
                s.async = true;
                s.onload = function() {
                  window.ClearFeed('init', {
                    client_id: '${process.env.NEXT_PUBLIC_CLEARFEED_CLIENT_ID}'
                  });
                  window.ClearFeed('open');
                };
                document.body.appendChild(s);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
