import { useState } from 'react';

function Accordion(props) {
  const [openIndex, setOpenIndex] = useState(null);

  function handleClick(index) {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  }

  return (
    <div className="border border-gray-300 rounded-lg">
      {props.items.map((item, index) => (
        <div key={index} className="border-b border-gray-300 last:border-b-0">
          <button
            onClick={() => handleClick(index)}
            className="w-full text-left p-4 font-semibold flex justify-between"
          >
            {item.question}
            <span>{openIndex === index ? '−' : '+'}</span>
          </button>
          {openIndex === index && <p className="px-4 pb-4 text-gray-600">{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
