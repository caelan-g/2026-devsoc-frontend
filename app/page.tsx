"use client";
import { ImageCard } from "@/components/ui/image-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Funnel,
  ListFilter,
  Search,
  LayoutGrid,
  Moon,
  Map,
} from "lucide-react";
import { rooms } from "@/app/data/rooms";
import { useState } from "react";

export default function Home() {
  const [doorState, setDoorState] = useState<"open" | "closed">("open");
  function toggleDoor() {
    setDoorState(doorState === "open" ? "closed" : "open");
  }
  return (
    <main className="flex flex-col gap-3">
      <div className="flex flex-row justify-between border-b border-muted-foreground/30 items-center px-4 py-2">
        <div className="flex items-center">
          <div className="cursor-pointer" onClick={toggleDoor}>
            <img
              src={
                doorState === "open"
                  ? "/images/freeRoomsLogo.png"
                  : "/images/freeRoomsDoorClosed.png"
              }
              alt="Free Rooms Logo"
              width={40}
              height={40}
            />
          </div>
          <span className="text-2xl font-semibold tracking-tighter text-accent hidden sm:block font-(--font-inter)">
            Freerooms
          </span>{" "}
          {/* soz i couldn't be asked to find the freerooms font 🙏 */}
        </div>
        <div className="flex gap-1">
          <Button variant="secondary">
            <Search />
          </Button>
          <Button variant="secondary">
            <LayoutGrid fill="currentColor" />
          </Button>
          <Button variant="secondary">
            <Map />
          </Button>
          <Button variant="secondary">
            <Moon />
          </Button>
        </div>
      </div>
      <div className="relative flex mx-4 sm:hidden">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <Input className="pl-9" placeholder="Search for a building..." />
      </div>
      <div className="flex flex-row justify-between px-4">
        <Button variant="outline">
          <Funnel fill="currentColor" /> Filters
        </Button>
        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input className="pl-9" placeholder="Search for a building..." />
        </div>
        <Button variant="outline">
          <ListFilter /> Sort
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 px-4">
        {rooms.map((room) => (
          <ImageCard key={room.id} room={room} />
        ))}
      </div>
    </main>
  );
}
