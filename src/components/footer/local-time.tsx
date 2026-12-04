import { useEffect, useMemo, useState } from "react";

function getTimeInZone(timeZone: string, date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-NZ", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return formatter.format(date);
}

function LocalTime() {
  const [date, setDate] = useState<Date>();
  useEffect(() => {
    const remaing = date ? (60 - date.getSeconds()) * 1000 : 0;
    const id = setTimeout(() => setDate(new Date()), remaing);
    return () => clearTimeout(id);
  }, [date]);

  return (
    <div className="flex items-center gap-1.5 shrink-0" role="group">
      {date && (
        <img
          src={`/weather.png?${date.getHours()}`}
          alt=""
          loading="eager"
          decoding="async"
          aria-hidden="true"
          width={16}
          height={16}
          className="size-4 inline-block shrink-0 select-none opacity-80"
        />
      )}

      {date ? (
        <time dateTime={date.toISOString()} suppressHydrationWarning>
          {getTimeInZone("Pacific/Auckland", date).replace(/\s/g, "")} in Rotorua, NZ
        </time>
      ) : (
        <span>loading...</span>
      )}
    </div>
  );
}

export default LocalTime;
