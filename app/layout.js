import './globals.css'; // Aapki global CSS file yahan import hogi

// Poori website ke liye metadata (title, description) yahan set hoga
export const metadata = {
  title: 'Haircut - Your Barber Shop',
  description: 'Premium haircut and grooming services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Yeh body tag sabhi pages par apply hoga */}
      <body className="flex flex-col min-h-screen bg-white">
        {/* Yahan par Header ya Footer nahi hai. */}
        {/* Next.js yahan par aapke doosre layouts aur pages ko render karega. */}
        {children}
      </body>
    </html>
  )
}
