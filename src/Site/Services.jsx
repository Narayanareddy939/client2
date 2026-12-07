import ServiceExplorer from "./ServiceExplorer";

export default function Services({ activeCategory, onCategoryChange, onEnquire }) {
  return (
    <ServiceExplorer
      activeCategory={activeCategory}
      onCategoryChange={onCategoryChange}
      onEnquire={onEnquire}
    />
  );
}
