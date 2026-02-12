import { useEffect, useMemo, useState } from "react";

function getTimeInZone(timeZone: string, date = new Date()) {
  const formatter = new Intl.DateTimeFormat(undefined, {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return formatter.format(date);
}

function LocalTime() {
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const id = setTimeout(() => setDate(new Date()), (60 - date.getSeconds()) * 1000);
    return () => clearTimeout(id);
  }, [date]);

  const display = useMemo(() => {
    const timeZone = "Pacific/Auckland";
    return `Rotorua, ${getTimeInZone(timeZone, date)}`;
  }, [date]);

  return (
    <div className="contents" role="group">
      <img
        src={`/weather.png?${date.getHours()}`}
        alt=""
        loading="eager"
        decoding="async"
        aria-hidden="true"
        width={16}
        height={16}
        className="size-4 -mr-1 inline-block shrink-0 select-none"
      />

      <time className="text-xs" dateTime={date.toISOString()} suppressHydrationWarning>
        {display}
      </time>
    </div>
  );
}

export default LocalTime;
