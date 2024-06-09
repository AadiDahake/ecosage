export default function Timeline({
  events,
}: {
  events: { year: number; description: string }[];
}) {
  return (
    <div className="">
      {events.map((event, index) => (
        <div key={event.year} className="flex gap-x-3">
          <div
            className={`relative top-5 ${index === events.length - 1 ? "" : "after:absolute after:-bottom-2 after:start-3.5 after:top-5 after:w-[2px] after:translate-x-[-0.5px] after:bg-white last:after:hidden"}`}
          >
            <div className="relative z-10 flex size-7 items-center justify-center">
              <div className="size-4 rounded-full bg-white" />
            </div>
          </div>
          <div className="pb-8">
            <div className="flex flex-col">
              <h1 className="my-0 flex font-semibold text-racing-green-800">
                {event.year}
              </h1>
              <h4 className="my-0 flex font-semibold text-racing-green-700">
                {getCurrentYear() - event.year === 0
                  ? "Today"
                  : `${getCurrentYear() - event.year} years ago`}
              </h4>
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
