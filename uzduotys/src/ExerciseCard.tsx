import { useState } from "react";
import type { Exercise, WorkoutSet } from "./types";

type ExerciseCardProps = {
  exercise: Exercise;
};

export function ExerciseCard(props: ExerciseCardProps) {
  // Kiekviena serija saugo savo reps ir weight.
  const [sets, setSets] = useState(props.exercise.sets);

  function addSet() {
    const newSet: WorkoutSet = {
      id: Date.now(),
      reps: null,
      weight: null,
    };

    setSets((previousSets) => [...previousSets, newSet]);
  }
  function removeSet(setId: number) {
    setSets((previousSets) => previousSets.filter((set) => set.id !== setId));
  }

  function updateReps(setId: number, reps: number | null) {
    if (reps !== null && (!Number.isInteger(reps) || reps < 1)) {
      return;
    }
    setSets((previousSets) =>
      previousSets.map((set) => {
        if (set.id === setId) {
          return { ...set, reps };
        }

        return set;
      }),
    );
  }
  function updateWeight(setId: number, weight: number | null) {
    setSets((previousSets) =>
      previousSets.map((set) => {
        if (set.id === setId) {
          return { ...set, weight };
        }

        return set;
      }),
    );
  }
  return (
    <article>
      <h2>{props.exercise.name}</h2>
      <p>{sets.length} sets</p>

      {sets.map((set, index) => (
        <div key={set.id}>
          <p>Set {index + 1}</p>

          {/* Čia kursime pakartojimų įvedimo lauką. */}
          <input
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            placeholder="---"
            aria-label="Reps"
            value={set.reps ?? ""}
            onChange={(event) => {
              const value = event.currentTarget.value;

              if (value === "") {
                updateReps(set.id, null);
              } else {
                updateReps(set.id, Number(value));
              }
            }}
          />

          {/* Čia kursime svorio įvedimo lauką. */}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            placeholder="---"
            aria-label="Weight"
            value={set.weight ?? ""}
            onChange={(event) => {
              const value = event.currentTarget.value;

              if (value === "") {
                updateWeight(set.id, null);
              } else {
                updateWeight(set.id, Number(value));
              }
            }}
          />

          <button type="button" onClick={() => removeSet(set.id)}>
            Remove set
          </button>
        </div>
      ))}

      <button type="button" onClick={addSet}>
        Add set
      </button>
    </article>
  );
}
