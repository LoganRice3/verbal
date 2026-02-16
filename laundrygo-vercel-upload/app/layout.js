export const metadata = {
  title: "LaundryGo",
  description: "Rent washers & dryers delivered to your door."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f4f6f8" }}>
        {children}
      </body>
    </html>
  );
}
