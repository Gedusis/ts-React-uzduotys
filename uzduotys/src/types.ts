export type Exercise = {
  id: number;
  name: string;
  sets: WorkoutSet[];
};
export type WorkoutSet = {
  id: number;
  reps: number | null;
  weight: number | null;
};
export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "legs"
  | "arms"
  | "core";

export type ExerciseDefinition = {
  id: number;
  name: string;
  muscleGroup: MuscleGroup;
  imageUrl?: string;
};
