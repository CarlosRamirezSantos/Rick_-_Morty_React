import type { Gender } from "./rick-and-morty.response";

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    image: string;
    gender: Gender;
    origin: { name: string;  };
    location: { name: string;  };
}