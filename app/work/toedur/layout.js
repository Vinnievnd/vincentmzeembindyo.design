import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const description =
  "A mentorship platform connecting university students to industry mentors — discovery, matching, scheduling, and async messaging in one calm, low-pressure surface.";

export const metadata = {
  title: "Toedur Web App — Vincent Mzee Mbindyo",
  description,
  openGraph: {
    title: "Toedur Web App — Vincent Mzee Mbindyo",
    description,
    images: [{ url: "/work/toedur/og.jpg", width: 1200, height: 630, alt: "Toedur website on a MacBook" }],
  },
  twitter: { card: "summary_large_image", images: ["/work/toedur/og.jpg"] },
};

export default function Layout({ children }) {
  return <div className={`${poppins.variable} td-scope`}>{children}</div>;
}
