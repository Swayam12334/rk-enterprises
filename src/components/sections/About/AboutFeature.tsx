type AboutFeatureProps = {
  text: string;
};

function AboutFeature({ text }: AboutFeatureProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-3 w-3 rounded-full bg-[#0B3C6D]" />
      <span className="text-gray-700">{text}</span>
    </div>
  );
}

export default AboutFeature;