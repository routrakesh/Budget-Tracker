// import { Outfit } from "next/font/google";
// import "./globals.css";
// import { ClerkProvider } from "@clerk/nextjs";

// const outfitFont = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

// export const metadata = {
//   title: "Expense Tracker",
//   description: "Track and manage your expenses with ease",
// };

// export default function RootLayout({ children }) {
//   return (
//     <ClerkProvider>
//       <html lang="en">
//         <body className={`${outfitFont.className} antialiased`}>
//           {children}
//         </body>
//       </html>
//     </ClerkProvider>
//   );
// }

import { Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

const outfitFont = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata = {
  title: "Expense Tracker",
  description: "Track and manage your expenses",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${outfitFont.className} antialiased`}>
          <Toaster position="top-center" />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
