import { useNavigate } from 'react-router-dom';

const Proposal = () => {
  const [yesSize, setYesSize] = useState(1);
  const [noText, setNoText] = useState("No");
  const [noPos, setNoPos] = useState({ top: 'auto', left: 'auto' });
  const navigate = useNavigate();

  const handleNo = () => {
    setYesSize(yesSize + 0.5); // Yes gets bigger
    const texts = ["Really?", "Are you sure?", "Pookie please!", "Error 404: Yes only", "Think again!"];
    setNoText(texts[Math.floor(Math.random() * texts.length)]);
    
    // Jump to random position
    const x = Math.random() * 70 + 10;
    const y = Math.random() * 70 + 10;
    setNoPos({ top: `${y}%`, left: `${x}%`, position: 'absolute' });
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center relative bg-valentine-light">
      <h1 className="text-5xl font-bold text-valentine-red mb-12 text-center">Will you be my Valentine?</h1>
      <div className="flex gap-4 items-center">
        <button 
          onClick={() => navigate('/success')}
          style={{ transform: `scale(${yesSize})` }}
          className="px-8 py-4 bg-green-500 text-white rounded-full font-bold shadow-lg hover:bg-green-600 transition-all"
        >
          Yes
        </button>
        <button 
          onMouseEnter={handleNo}
          style={noPos}
          className="px-8 py-4 bg-valentine-red text-white rounded-full font-bold shadow-lg"
        >
          {noText}
        </button>
      </div>
    </div>
  );
};