import { useState, useEffect } from 'react';
import Header from '../components/Header';
import WorkoutCard from '../components/WorkoutCard';
import Modal from '../components/Modal';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  // get the data from the json file when the page loads
  useEffect(() => {
    fetch('/data/workouts.json')
      .then((response) => response.json())
      .then((data) => setWorkouts(data));
  }, []);

  return (
    <div>
      <Header title="Workouts" subtitle="Click a workout to see the details" />

      <div className="max-w-5xl mx-auto px-4 mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workouts.map((workout) => (
          <WorkoutCard
            key={workout.id}
            name={workout.name}
            level={workout.level}
            muscles={workout.muscles}
            onClick={() => setSelectedWorkout(workout)}
          />
        ))}
      </div>

      <Modal
        isOpen={selectedWorkout !== null}
        onClose={() => setSelectedWorkout(null)}
        title={selectedWorkout?.name}
      >
        <p><strong>Level:</strong> {selectedWorkout?.level}</p>
        <p><strong>Muscles:</strong> {selectedWorkout?.muscles}</p>
        <p><strong>Sets:</strong> {selectedWorkout?.sets}</p>
        <p className="mt-3 text-gray-600">{selectedWorkout?.description}</p>
      </Modal>
    </div>
  );
}

export default Workouts;
