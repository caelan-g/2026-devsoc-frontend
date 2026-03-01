import Image from "next/image";
import { Room } from "@/app/types/room";
export function ImageCard({ room }: { room: Room }) {
  return (
    <>
      <div
        className="flex-col justify-between bg-cover bg-center min-h-80 p-2 hidden sm:flex rounded-lg"
        style={{
          backgroundImage: `url(${room.image})`,
        }}
      >
        <div className="ml-auto flex flex-row gap-1 font-bold text-xs bg-white rounded-lg p-3 border border-muted">
          <div className="rounded-full bg-green-500 size-2.5 my-auto"></div>
          <span>{room.available} rooms available</span>
        </div>
        <div className="rounded-md bg-accent font-semibold text-white text-sm p-4 truncate">
          {room.name}
        </div>
      </div>
      <div
        className="flex-row justify-between bg-cover bg-center min-h-24 items-center p-2 flex sm:hidden rounded-lg"
        style={{
          backgroundImage: `url(${room.image})`,
        }}
      >
        <div className="rounded-md font-semibold text-white text-sm p-4">
          {room.name}
        </div>
        <div className="my-auto flex flex-row gap-1 font-bold text-xs bg-white rounded-lg p-3 border border-muted">
          <div className="rounded-full bg-green-500 size-2.5 my-auto"></div>
          <span>
            {room.available}/{room.available}
          </span>
        </div>
      </div>
    </>
  );
}
