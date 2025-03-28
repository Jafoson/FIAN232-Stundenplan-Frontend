import { ScheduleItem } from "./overlappingSchedule";

/**
 * Ermittelt den spätesten endDate-Zeitpunkt aus einer Liste von ScheduleItems.
 * @param scheduleItems - Array von ScheduleItems.
 * @returns Das späteste endDate als ISO-String.
 */
export const getLatestEndDate = (scheduleItems: ScheduleItem[]): Date => {
  if (scheduleItems.length === 0) {
    throw new Error("Das Array der ScheduleItems ist leer.");
  }

  const latestEndDate = new Date(
    Math.max(...scheduleItems.map((item) => new Date(item.endDate).getTime()))
  );

  return latestEndDate;
};