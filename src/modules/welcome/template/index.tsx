import bj from "@assets/bj.png";
import Image from "next/image";

const WelcomeTemplate = () => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold text-gray-400">Wedding Day</h1>
      <p className="text-xl text-gray-500">💗 Bell & P'Jack 💗</p>
      <Image src={bj} alt="bj" priority />
      <button type="button" className="text-gray-400 text-5xl animate-bounce">
        ⬇
      </button>
    </div>
  );
};

export default WelcomeTemplate;
