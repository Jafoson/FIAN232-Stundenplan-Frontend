export const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  export const setUniversalTime = (timeString: string) => {
    const time = new Date();
    const [hours, minutes] = timeString.split(":");
    time.setHours(parseInt(hours));
    time.setMinutes(parseInt(minutes));
    return time;
  };

  export const calculateTimeDifference = (start: Date, end: Date): number => {
    const differenceInMilliseconds = end.getTime() - start.getTime();
    const differenceInMinutes = differenceInMilliseconds / 60000;
    return differenceInMinutes;
  };