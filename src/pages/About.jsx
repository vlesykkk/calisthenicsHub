import Header from '../components/Header';
import Accordion from '../components/Accordion';

const faqs = [
  { question: 'Do I need equipment?', answer: 'No. You can start with just the floor. A pull-up bar helps later.' },
  { question: 'How often should I train?', answer: 'Three times a week is a good start for beginners.' },
  { question: 'Am I too old to start?', answer: 'No! People start calisthenics in their 30s, 40s and even later.' },
  { question: 'Can I build muscle with calisthenics?', answer: 'Yes, as long as you keep making the exercises harder over time.' },
];

function About() {
  return (
    <div>
      <Header title="About Me" subtitle="Why I started calisthenics" />

      <div className="max-w-3xl mx-auto px-4 mt-10">
        <p className="text-gray-700">
          My name is Vladyslav. I got into calisthenics after seeing my dad do a handstand when I
          was a kid. I have been training for about 4 years and now I coach other people online.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">FAQ</h2>
        <Accordion items={faqs} />
      </div>
    </div>
  );
}

export default About;
