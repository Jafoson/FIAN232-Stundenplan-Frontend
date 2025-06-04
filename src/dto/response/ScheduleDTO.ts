export interface ScheduleItemDTO {
  startdate: string;
  enddate: string;
  name: string;
  teacher: string;
  substituteTeacher: string;
  room: string;
  roomId: number;
  iconName: string;
  id: number;
  cancelled: boolean;
  column?: number;
  hasOverlap?: boolean;
}

export interface ScheduleDayDTO {
  date: string;
  data: ScheduleItemDTO[];
}


export type ScheduleResponseDTO = ScheduleDayDTO[]; 