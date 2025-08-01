import Image from "next/image";
import Link from "next/link";

type Track = {
  wrapperType: string;
  kind: string;
  artistId: number;
  collectionId: number;
  trackId: number;
  artistName: string;
  collectionName: string;
  trackName: string;
  collectionCensoredName: string;
  trackCensoredName: string;
  artistViewUrl: string;
  collectionViewUrl: string;
  feedUrl: string;
  trackViewUrl: string;
  artworkUrl100: string;
  artworkUrl30: string;
  artworkUrl60: string;
  artworkUrl600: string;
  collectionPrice: number;
  trackPrice: number;
  collectionHdPrice: number;
  releaseDate: Date;
  collectionExplicitness: string;
  trackExplicitness: string;
  trackCount: number;
  trackTimeMillis: number;
  country: string;
  currency: string;
  primaryGenreName: string;
  contentAdvisoryRating: string;
  genreIds: string[];
  genres: string[];
};

export function Tracks({ tracks }: Track[]) {
  return tracks?.map((track) => {
    return (
      <div
        key={track.trackId}
        style={{ width: "calc(25% - 20px)" }}
        // onClick={setSelectedImg(i)}
      >
        <Link href={track.trackViewUrl}>
          <Image
            src={track.artworkUrl100}
            alt={"track image"}
            width={100}
            height={100}
            // className="w-full h-64 object-cover"
          />
        </Link>

        <h2>Track: {track.trackName}</h2>
        <p>Artist: {track.artistName}</p>
        <p>Album: {track.collectionName}</p>
        <br />
      </div>
    );
  });
}
