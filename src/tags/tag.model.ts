export interface Tag {
  id: number;
  name: string;
  color: string;
}

export interface HabitTag {
  habitId: number;
  tagId: number;
}