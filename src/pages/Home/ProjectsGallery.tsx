import { projects } from "../../data/projects";
import SectionHeader from "../../components/SectionHeader";

export default function ProjectsGallery() {
  return (
    <section className="max-md:px-5 max-md:py-15 lg:p-20 bg-outer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          title="Latest works"
          heading="Our latest projects of landscaping work"
          description="We are a comprehensive grounds care company using proven systems to provide top-notch lawn care and landscape solutions for both commercial and residential clients."
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl aspect-4/3 bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img
                src={project.src}
                alt={project.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Optional dark overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
