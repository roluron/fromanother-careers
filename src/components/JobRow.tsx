interface JobRowProps {
  title: string;
  location: string;
}

export default function JobRow({ title, location }: JobRowProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 group hover:bg-gray-50 -mx-4 px-4 transition-colors">
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 group-hover:text-amber-700 transition-colors">
          {title}
        </h3>
      </div>
      <div className="flex items-center gap-6 ml-4">
        <span className="text-sm text-gray-500 hidden sm:block">{location}</span>
        <a
          href="#"
          className="px-4 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap"
        >
          Apply
        </a>
      </div>
    </div>
  );
}
