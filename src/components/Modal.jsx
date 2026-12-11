function Modal(props) {
  if (!props.isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-3">{props.title}</h2>
        {props.children}
        <button
          onClick={props.onClose}
          className="mt-5 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
