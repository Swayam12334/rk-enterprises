type SectionProps = {
  children: React.ReactNode;
  className?: string;
};

function Section({ children, className = "" }: SectionProps) {
  return (
    <section className={`py-20 ${className}`}>
      {children}
    </section>
  );
}

export default Section;