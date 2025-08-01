"use client";

import { useEffect, useRef } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { useState } from "react";
import { getTracksHandler, searchTracksHandler } from "./api/route";
import { Tracks } from "./components/tracks";

export default function Home() {
  const [isTracksLoaded, setIsTracksLoaded] = useState(false);

  // load tracks
  const [data, setData] = useState();
  const [fullData, setFullData] = useState();
  useEffect(() => {
    getTracksHandler()
      .then((data) => {
        setFullData(data);
        setData(data);
      })
      .then(() => setIsTracksLoaded(true));
  }, []);

  // handle search icon view
  const clickPoint = useRef(null);
  const handleFocus = () => {
    clickPoint.current.style.display = "none";
  };
  const handleBlur = () => {
    clickPoint.current.style.display = "block";
  };

  // handle enter search
  const handleKeyUp = async (e: { key: string }) => {
    if (e.key === "Backspace" && query.trim() == "") {
      setData(fullData);
    }
  };
  const [query, setQuery] = useState("");
  const handleKeyDown = async (e: { key: string }) => {
    if (e.key === "Enter" && query.trim()) {
      setData(await searchTracksHandler(query));
    }
  };

  return (
    <div className="items-center px-4 grid justify-center">
      <div
        className="items-center px-4 flex justify-center"
        style={{ padding: "20px 100px 20px 100px" }}
      >
        <div className="relative mr-3">
          <div className="absolute top-3 left-3 items-center" ref={clickPoint}>
            <AiOutlineSearch />
          </div>
          <input
            type="text"
            className="block p-2 pl-10 w-70 text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:pl-3"
            placeholder="Search Here..."
            onFocus={handleFocus}
            onBlur={handleBlur}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyUp={handleKeyUp}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div>
          <div className={`${isTracksLoaded ? "block" : "hidden"}`}>
            {"Result count: " + JSON.stringify(data?.resultCount | 0)}
          </div>
        </div>
      </div>
      <div
        className={`${isTracksLoaded ? "block" : "hidden"}`}
        style={{ padding: "20px 100px 20px 100px" }}
      >
        <div className="flex flex-wrap mt-10">
          {/* @ts-expect-error Server Component */}
          <Tracks tracks={data?.results} />
        </div>
      </div>
    </div>
  );
}
