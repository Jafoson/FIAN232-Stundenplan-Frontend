import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface DateContextType {
  today: Date;
  date: Date;
  time: Date;
  setSelectedDate: (date: Date) => void;
  getISOWeek: () => number;
}

const DateContext = createContext<DateContextType | undefined>(undefined);

interface DateProviderProps {
  children: ReactNode;
}

export const DateProvider = ({ children }: DateProviderProps) => {
  const [date, setSelectedDate] = useState<Date>(new Date());
  const [time, setTime] = useState<Date>(new Date());
  const today = new Date();

  // useEffect(() => {
  //   const updateToNextMinute = () => {
  //     const now = new Date();
  //     setTime(now);
  //     const msUntilNextMinute =
  //       60000 - (now.getSeconds() * 1000 + now.getMilliseconds());
  //     setTimeout(updateToNextMinute, msUntilNextMinute);
  //   };

  //   updateToNextMinute(); // Start initial update

  //   return () => clearTimeout(0); // Cleanup timeout on unmount
  // }, []);

  function getISOWeek(): number {
    const d = new Date(date);
    d.setDate(d.getDate() - d.getDay() + 1);
    const startOfYear = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor(
      (d.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000)
    );
    return Math.ceil((days + 1) / 7);
  }

  return (
    <DateContext.Provider
      value={{ date, setSelectedDate, today, time, getISOWeek }}
    >
      {children}
    </DateContext.Provider>
  );
};

export const useDateContext = () => {
  const context = useContext(DateContext);
  if (context === undefined) {
    throw new Error("useDateContext must be used within a DateProvider");
  }
  return context;
};
