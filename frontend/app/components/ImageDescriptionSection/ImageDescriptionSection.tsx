'use client';

interface ImageDescriptionSectionProps {
  imageAnalysisResult: string;
};

const ImageDescriptionSection = ({
  imageAnalysisResult
}: ImageDescriptionSectionProps) => {

  const sections = imageAnalysisResult
    .split(/\*\s*\*\*/)
    .map(section => {
      const [heading, content] = section.split(":**");

      return {
        heading,
        content,
      }
    })
    .filter(Boolean);

  return (
    <>
      {sections.map((section) => (
        <div key={section.heading}>
          <strong>{section.heading}</strong>
          <br/>
          <p className="my-2">{section.content}</p>
        </div>
      ))}
    </>
  );
};

export default ImageDescriptionSection;
