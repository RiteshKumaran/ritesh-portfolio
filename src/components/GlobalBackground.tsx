export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none">
      {/* Light Mode: Black Dots */}
      <div 
        className="absolute inset-0 w-full h-full bg-[#DFF1FE] dark:hidden transition-colors duration-300"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.25) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Dark Mode: White Dots */}
      <div 
        className="absolute inset-0 w-full h-full hidden dark:block bg-neutral-950 transition-colors duration-300"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.15) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}

