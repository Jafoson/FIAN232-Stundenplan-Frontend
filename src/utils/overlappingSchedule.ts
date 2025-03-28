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
const isOverlapping = (item1: ScheduleItem, item2: ScheduleItem): boolean => {
  return item1.startDate < item2.endDate && item1.endDate > item2.startDate;
};

// 📊 Hauptfunktion zur Gruppierung und Spaltenzuweisung
export const assignColumnsAndGroups = (scheduleItems: ScheduleItem[]): ScheduleItem[][] => {
  // 1️⃣ Sortiere nach Startzeit
  scheduleItems.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

  const groups: ScheduleItem[][] = [];
  let currentGroup: ScheduleItem[] = [];

  // 2️⃣ Gruppiere überlappende Items
  for (const item of scheduleItems) {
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
    const columns: ScheduleItem[][] = [];
    
    for (const item of group) {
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

  console.log(JSON.stringify(groups, null, 4));

  return groups;
};
