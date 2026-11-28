import { useRef, useState } from "react";
import type { Exercise, ExerciseDefinition } from "./types";
import { WorkoutHeader } from "./WorkoutHeader";
import { ExerciseCard } from "./ExerciseCard";
import "./App.css";
import { exerciseLibrary } from "./exerciseLibrary";

function App() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const nextExerciseId = useRef(1);

  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  function addExercise(definition: ExerciseDefinition) {
    const exerciseId = nextExerciseId.current;
    nextExerciseId.current += 1;

    const newExercise: Exercise = {
      id: exerciseId,
      name: definition.name,
      sets: [],
    };

    setExercises((previousExercises) => [...previousExercises, newExercise]);

    setIsCatalogOpen(false);
  }

  function removeExercise(exerciseId: number) {
    setExercises((previousExercises) =>
      previousExercises.filter((exercise) => exercise.id !== exerciseId),
    );
  }

  return (
    <main>
      <WorkoutHeader title="My Workout" subtitle="Track your progress" />

      {exercises.map((exercise) => (
        <div key={exercise.id}>
          <ExerciseCard exercise={exercise} />

          <button type="button" onClick={() => removeExercise(exercise.id)}>
            Remove Exercise
          </button>
        </div>
      ))}

      <button type="button" onClick={() => setIsCatalogOpen(true)}>
        + Add Exercise
      </button>
      {isCatalogOpen && (
        <section>
          <h2>Choose an exercise</h2>

          {exerciseLibrary.map((exercise) => (
            <div key={exercise.id}>
              <p>{exercise.name}</p>

              <button type="button" onClick={() => addExercise(exercise)}>
                Add
              </button>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default App;
