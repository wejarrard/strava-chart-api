import type { Activity } from "./strava";

const CELL_SIZE = 10;
const CELL_SPACING = 2;
const WEEKS = 52;

const ACTIVITY_COLORS: Record<string, string> = {
  Run: "#FF6B35",
  Bike: "#4ECDC4",
  Swim: "#45B7D1",
  Ski: "#9D4EDD",
};

const ACTIVITY_LETTERS: Record<string, string> = {
  Run: "R",
  Bike: "B",
  Swim: "S",
  Ski: "X",
};

export function generateSVG(activities: Activity[]): string {
  // Group activities by week
  const weekActivities = groupByWeek(activities);

  // Calculate SVG dimensions
  const width = WEEKS * (CELL_SIZE + CELL_SPACING);
  const height = CELL_SIZE;

  let svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">\n`;

  // Generate grid (one row showing weeks)
  const now = new Date();
  for (let weekIdx = 0; weekIdx < WEEKS; weekIdx++) {
    // Calculate which week we're looking at (counting backwards from today)
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - (WEEKS - weekIdx) * 7);

    // Get activity type for this week
    const activityType = weekActivities[getWeekKey(weekStart)] || "";

    // Get color and letter
    const color = activityType ? ACTIVITY_COLORS[activityType] : "#EEEEEE";
    const letter = activityType ? ACTIVITY_LETTERS[activityType] : "";

    // Draw cell
    const x = weekIdx * (CELL_SIZE + CELL_SPACING);
    const y = 0;

    // Rectangle
    svg += `  <rect x="${x}" y="${y}" width="${CELL_SIZE}" height="${CELL_SIZE}" fill="${color}"/>\n`;

    // Text (letter symbol)
    if (letter) {
      const textX = x + CELL_SIZE / 2;
      const textY = y + CELL_SIZE / 2 + 3; // adjust for vertical centering
      svg += `  <text x="${textX}" y="${textY}" font-size="6" font-family="monospace" text-anchor="middle" fill="white">${letter}</text>\n`;
    }
  }

  svg += "</svg>";
  return svg;
}

function groupByWeek(activities: Activity[]): Record<string, string> {
  const weekCounts: Record<string, Record<string, number>> = {};

  for (const activity of activities) {
    const date = new Date(activity.start_date);
    const weekKey = getWeekKey(date);

    if (!weekCounts[weekKey]) {
      weekCounts[weekKey] = {};
    }

    // Categorize activity
    const activityType = categorizeActivity(activity.sport_type);
    if (activityType) {
      weekCounts[weekKey][activityType] =
        (weekCounts[weekKey][activityType] || 0) + 1;
    }
  }

  // Find most frequent activity type per week
  const result: Record<string, string> = {};
  for (const [weekKey, counts] of Object.entries(weekCounts)) {
    let maxCount = 0;
    let mostFrequent = "";

    for (const [activityType, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        mostFrequent = activityType;
      }
    }

    result[weekKey] = mostFrequent;
  }

  return result;
}

function getWeekKey(date: Date): string {
  // ISO week calculation
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function categorizeActivity(sportType: string): string {
  switch (sportType) {
    case "Run":
      return "Run";
    case "Ride":
    case "VirtualRide":
    case "MountainBikeRide":
    case "GravelRide":
      return "Bike";
    case "Swim":
      return "Swim";
    case "NordicSki":
      return "Ski";
    default:
      return "";
  }
}
