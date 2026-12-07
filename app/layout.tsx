


// import type { Metadata } from "next";
// import "./globals.css";

// export const metadata: Metadata = {
//   title: "Modern and Elegant Jackets",
//   description:
//     "Discover stylish, comfortable, and protective modern jackets.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }




import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern and Elegant Jackets",
  description:
    "Discover stylish, comfortable, and protective modern jackets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}








