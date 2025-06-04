import { ScheduleResponseDTO, ScheduleItemDTO } from "../dto/response/ScheduleDTO";

// 🛠️ Typdefinitionen
export type ScheduleItem = {
  startDate: Date;
  endDate: Date;
  name: string;
  teacher: string;
  room: string;
  iconName: string;
  id: string;
  column?: number;
  hasOverlap?: boolean;
};

// ⚡ Hilfsfunktion zur Überprüfung von Überschneidungen
const isOverlapping = (item1: ScheduleItemDTO, item2: ScheduleItemDTO): boolean => {
  if (!item1?.startdate || !item1?.enddate || !item2?.startdate || !item2?.enddate) {
    return false;
  }
  
  const start1 = new Date(item1.startdate);
  const end1 = new Date(item1.enddate);
  const start2 = new Date(item2.startdate);
  const end2 = new Date(item2.enddate);

  return start1 < end2 && end1 > start2;
};

// 📊 Hauptfunktion zur Gruppierung und Spaltenzuweisung
export const assignColumnsAndGroups = (scheduleItems: ScheduleItemDTO[]): ScheduleItemDTO[][] => {
  if (!scheduleItems || scheduleItems.length === 0) {
    return [];
  }

  // 1️⃣ Sortiere nach Startzeit
  scheduleItems.sort((a, b) => {
    const dateA = new Date(a.startdate);
    const dateB = new Date(b.startdate);
    return dateA.getTime() - dateB.getTime();
  });

  const groups: ScheduleItemDTO[][] = [];
  let currentGroup: ScheduleItemDTO[] = [];

  // 2️⃣ Gruppiere überlappende Items
  for (const item of scheduleItems) {
    if (!item?.startdate || !item?.enddate) continue;

    if (
      currentGroup.length === 0 || 
      currentGroup.some(groupItem => isOverlapping(groupItem, item))
    ) {
      currentGroup.push(item);
    } else {
      groups.push(currentGroup);
      currentGroup = [item];
    }
  }

  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }

  // 3️⃣ Weisen Sie Spalten innerhalb jeder Gruppe zu
  groups.forEach(group => {
    const columns: ScheduleItemDTO[][] = [];
    
    for (const item of group) {
      if (!item?.startdate || !item?.enddate) continue;
      
      let placed = false;

      for (let i = 0; i < columns.length; i++) {
        const lastItemInColumn = columns[i][columns[i].length - 1];
        if (!isOverlapping(lastItemInColumn, item)) {
          columns[i].push(item);
          item.column = i + 1;
          placed = true;
          break;
        }
      }

      if (!placed) {
        columns.push([item]);
        item.column = columns.length;
      }
    }

    // Prüfe auf Überschneidung innerhalb der Gruppe
    group.forEach(item => {
      item.hasOverlap = group.some(otherItem => 
        otherItem.id !== item.id && isOverlapping(item, otherItem)
      );
    });
  });

  return groups;
};
