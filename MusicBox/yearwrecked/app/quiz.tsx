"use client";

import { useRef, useState } from "react";

const tracks = [
  { title: "Smells Like Teen Spirit", artist: "Nirvana", year: 1991, options: [1989, 1991, 1993, 1995] },
  { title: "Crazy in Love", artist: "Beyoncé feat. Jay-Z", year: 2003, options: [2001, 2002, 2003, 2005] },
  { title: "Bad Guy", artist: "Billie Eilish", year: 2019, options: [2016, 2017, 2018, 2019] },
];

export default function Quiz() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const track = tracks[round];

  function choose(year: number) {
    if (!track || guess !== null) return;
    setGuess(year);
    if (year === track.year) setScore(score + 1);
  }

  function next() {
    setGuess(null);
    if (track) {
      setRound(round + 1);
    } else {
      setRound(0);
      setScore(0);
    }
    heading.current?.focus();
  }

  return (
    <section className="quiz" id="play" aria-labelledby="quiz-heading">
      <div className="quiz-top label"><span>Side B / Play</span><span>{track ? `Track 0${round + 1} / 0${tracks.length}` : "End of side"}</span></div>
      <h2 id="quiz-heading" ref={heading} tabIndex={-1}>{track ? "What year was it?" : `You got ${score} out of ${tracks.length}.`}</h2>
      {track ? (
        <>
          <p className="track"><strong>{track.title}</strong><span>{track.artist}</span></p>
          <div className="choices" role="group" aria-label="Release year">
            {track.options.map((year) => (
              <button key={year} type="button" onClick={() => choose(year)} aria-disabled={guess !== null} data-result={guess === null ? undefined : year === track.year ? "correct" : year === guess ? "wrong" : undefined}>
                {year}
              </button>
            ))}
          </div>
          <p className="feedback" role="status">{guess === null ? "Pick a release year." : guess === track.year ? `That’s right — ${track.year}.` : `Not quite. It came out in ${track.year}.`}</p>
          {guess !== null && <button type="button" className="action" onClick={next}>{round + 1 === tracks.length ? "See score" : "Next track"} <span aria-hidden="true">→</span></button>}
        </>
      ) : (
        <button type="button" className="action" onClick={next}>Play again <span aria-hidden="true">↻</span></button>
      )}
    </section>
  );
}
