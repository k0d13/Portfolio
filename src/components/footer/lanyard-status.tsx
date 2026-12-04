import { useLanyardWS, type Types } from "use-lanyard";

const USER_ID = "548150274414608399";

function getStatusColour(status?: string) {
  if (status === "online") return "#43b581";
  if (status === "idle") return "#ffa61a";
  if (status === "dnd") return "#f04747";
  return "#747f8d";
}

function getActivityString(activity?: Types.Activity, status: string = "offline") {
  if (activity?.type === 0) return ["playing", activity.name];
  if (activity?.type === 2) return ["listening to", activity.state];
  if (activity?.type === 3) return ["watching", activity.state];
  return [status];
}

function LanyardStatus() {
  const presence = useLanyardWS(USER_ID, {
    initialData: { discord_status: "loading..." } as any,
  });

  const statusColour = getStatusColour(presence?.discord_status);
  const [activityPrefix, activityTarget] = //
    getActivityString(presence?.activities?.[0], presence?.discord_status);

  return (
    <span className="flex items-center gap-2 flex-1 min-w-0">
      <div style={{ backgroundColor: statusColour }} className="size-1.5 rounded-full shrink-0" />

      <span className="truncate">
        {activityPrefix} {activityTarget}
      </span>
    </span>
  );
}

export default LanyardStatus;
