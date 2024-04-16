export default function Timeline({
  events,
}: {
  events: { year: number; description: string }[];
}) {
  return (
    <div className="mx-auto">
      {events.map((event, index) => (
        <div key={event.year} className="flex gap-x-3">
          <div className={`top-5 relative ${index === events.length - 1 ? "" : "last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white"}`}>
            <div className="relative z-10 size-7 flex justify-center items-center">
              <div className="size-4 rounded-full bg-white" />
            </div>
          </div>
          <div className="pb-8">
            <div className="flex items-center">
              <h1 className="my-0 flex font-semibold text-racing-green-800">
                {event.year}
              </h1>
              <p className="text-zinc-700 px-2">•</p>
              <h3 className="my-0 flex font-semibold text-racing-green-700">
                {(getCurrentYear() - event.year) === 0 ? "Today" : `${getCurrentYear() - event.year} years ago`}
              </h3>
            </div>

            <p className="mt-1 text-sm text-racing-green-950">
              {event.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function getCurrentYear() {
  return new Date().getFullYear();
}
