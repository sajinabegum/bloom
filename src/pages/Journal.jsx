import { useState } from "react";

import PageWrapper from "../components/common/PageWrapper";
import TopBar from "../components/common/TopBar";
import BottomNav from "../components/common/BottomNav";
import Card from "../components/ui/Card";
import Textarea from "../components/ui/Textarea";
import useLocalStorage from "../hooks/useLocalStorage";

const Journal = () => {
  const [entries, setEntries] = useLocalStorage("journal", []);
  const [newEntry, setNewEntry] = useState("");

  const addEntry = () => {
    const text = newEntry.trim();
    if (!text) return;

    setEntries([
      ...entries,
      { id: Date.now(), text, date: new Date().toLocaleDateString() },
    ]);
    setNewEntry("");
  };

  return (
    <PageWrapper>
      <TopBar />
      <h2 className="mb-6 text-2xl font-bold">Your Journal</h2>

      <Card className="mb-6">
        <Textarea
          placeholder="What's on your mind today?"
          value={newEntry}
          onChange={(event) => setNewEntry(event.target.value)}
        />
        <button
          type="button"
          onClick={addEntry}
          className="mt-4 rounded-2xl bg-emerald-500 px-6 py-3 font-medium text-white transition hover:bg-emerald-600 disabled:opacity-60"
          disabled={!newEntry.trim()}
        >
          Save Entry
        </button>
      </Card>

      <div className="space-y-4">
        {entries
          .slice()
          .reverse()
          .map((entry) => (
            <Card key={entry.id}>
              <p className="text-sm text-slate-400">{entry.date}</p>
              <p className="mt-2 whitespace-pre-wrap">{entry.text}</p>
            </Card>
          ))}
        {entries.length === 0 && (
          <p className="text-center text-slate-400">No entries yet. Start writing!</p>
        )}
      </div>
      <BottomNav />
    </PageWrapper>
  );
};

export default Journal;
