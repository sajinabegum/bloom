import Card from "../ui/Card";
import useXPStore from "../../store/useXPStore";

const XPCard = () => {
  const { xp } = useXPStore();

  return (
    <Card className="mb-6 shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
      <p className="text-gray-400">Total XP</p>
      <h2 className="mt-3 text-5xl font-bold text-emerald-300">{xp}</h2>
      <p className="text-gray-500 mt-3">Level {Math.floor(xp / 100) + 1}</p>
    </Card>
  );
};

export default XPCard;
