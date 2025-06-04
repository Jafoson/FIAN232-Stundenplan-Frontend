import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScheduleResponseDTO } from "../dto/response/ScheduleDTO";
import { scheduleAPI } from "../api/scheduleApi";

interface DateContextType {
  today: Date;
  date: Date;
  time: Date;
  setSelectedDate: (date: Date) => void;
  getISOWeek: () => number;
  getWeekRange: () => { startWeek: number; endWeek: number; year: number };
  scheduleData: ScheduleResponseDTO | null;
  isLoading: boolean;
  error: string | null;
  refreshSchedule: () => Promise<void>;
}

const DateContext = createContext<DateContextType | undefined>(undefined);

interface DateProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "@schedule_data";

export const DateProvider = ({ children }: DateProviderProps) => {
  const [date, setSelectedDate] = useState<Date>(new Date());
  const [time, setTime] = useState<Date>(new Date());
  const [scheduleData, setScheduleData] = useState<ScheduleResponseDTO | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const today = new Date();

  // Lade gespeicherte Daten beim Start
  useEffect(() => {
    loadStoredSchedule();
  }, []);

  // Aktualisiere die Zeit jede Minute
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Lade gespeicherte Daten aus dem AsyncStorage
  const loadStoredSchedule = async () => {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedData) {
        setScheduleData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Fehler beim Laden der gespeicherten Daten:", error);
    }
  };

  // Speichere Daten im AsyncStorage
  const storeSchedule = async (data: ScheduleResponseDTO) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Fehler beim Speichern der Daten:", error);
    }
  };

  function getISOWeek(): number {
    const d = new Date(date);
    d.setDate(d.getDate() - d.getDay() + 1);
    const startOfYear = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor(
      (d.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000)
    );
    return Math.ceil((days + 1) / 7);
  }

  function getWeekRange() {
    const currentWeek = getISOWeek();
    const year = date.getFullYear();

    // Berechne die vorherige und nächste Woche
    const startWeek = currentWeek - 1;
    const endWeek = currentWeek + 1;

    return {
      startWeek: startWeek < 1 ? 52 : startWeek,
      endWeek: endWeek > 52 ? 1 : endWeek,
      year: year,
    };
  }

  // Aktualisiere den Stundenplan
  const refreshSchedule = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const weekRange = getWeekRange();
      const response = await scheduleAPI.getSchedule(weekRange);
      setScheduleData(response.data);
      await storeSchedule(response.data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Ein unbekannter Fehler ist aufgetreten"
      );
      console.error("Fehler beim Aktualisieren des Stundenplans:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Aktualisiere den Stundenplan, wenn sich das Datum ändert
  useEffect(() => {
    refreshSchedule();
  }, [date]);

  return (
    <DateContext.Provider
      value={{
        date,
        setSelectedDate,
        today,
        time,
        getISOWeek,
        getWeekRange,
        scheduleData,
        isLoading,
        error,
        refreshSchedule,
      }}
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
