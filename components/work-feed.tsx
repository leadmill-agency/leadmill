import { exampleFeed } from "@/lib/b2b";

// The feed of work done, shown as an example week. The entries are made up and labelled so.
export function WorkFeed() {
  return (
    <figure className="rounded-2xl border border-line bg-panel">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <span className="font-semibold">Your feed this week</span>
        <span className="rounded-md bg-background px-2.5 py-1 text-sm text-muted">Example</span>
      </figcaption>
      <ol>
        {exampleFeed.map((e, i) => (
          <li
            key={e.day}
            className={`grid grid-cols-[2.75rem_1fr] gap-x-2 px-5 py-4 sm:px-6 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <p className="display pt-0.5 text-lg text-muted">{e.day}</p>
            <div>
              <p className="font-semibold leading-snug">{e.t}</p>
              <p className="mt-0.5 leading-snug text-muted">{e.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
