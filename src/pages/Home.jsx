import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Carousel from '../components/Carousel';

const slides = [
  { title: 'No Gym Needed', text: 'All you need is your body, the floor and a pull-up bar.' },
  { title: 'Start at Any Age', text: 'Beginner friendly workouts for every fitness level.' },
  { title: 'Get Stronger Every Week', text: 'Train 3 times a week and watch your strength grow.' },
];

function Home() {
  return (
    <div>
      <Header title="Welcome to CalisthenicsHub" subtitle="Build strength with your own bodyweight" />

      <div className="max-w-5xl mx-auto px-4 mt-10">
        <Carousel slides={slides} />

        <div className="text-center mt-10">
          <h2 className="text-2xl font-bold">What is calisthenics?</h2>
          <p className="text-gray-600 mt-2">
            Calisthenics is training with your own bodyweight, like push-ups, pull-ups and squats.
          </p>
          <Link
            to="/workouts"
            className="inline-block mt-5 bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600"
          >
            See Workouts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
