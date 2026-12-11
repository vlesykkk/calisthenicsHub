function WorkoutCard(props) {
  return (
    <div className="border border-gray-300 rounded-lg p-5 shadow-sm">
      <span className="text-sm text-orange-500 font-semibold">{props.level}</span>
      <h3 className="text-xl font-bold mt-1">{props.name}</h3>
      <p className="text-gray-600 mt-1">{props.muscles}</p>
      <button
        onClick={props.onClick}
        className="mt-4 bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        View details
      </button>
    </div>
  );
}

export default WorkoutCard;
