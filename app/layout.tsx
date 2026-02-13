export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <h1>Hello Shakeel </h1>
        {children}
      </body>
    </html>
  );
}
