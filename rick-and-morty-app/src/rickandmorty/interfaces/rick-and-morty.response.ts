export interface RickAndMortyResponse {
    info:    Info;
    results: Result[];
}

export interface Info {
    count: number;
    pages: number;
    next:  string | null;
    prev:  string | null;
}

export interface Result {
    id:       number;
    name:     string;
    status:   Status;     
    species:  Species;    
    type:     string;
    gender:   Gender;    
    origin:   Location;
    location: Location;
    image:    string;
    episode:  string[];
    url:      string;
    created:  string;
}

export interface Location {
    name: string;
    url:  string;
}

// Estos son "Enums" o tipos literales. 
// TypeScript nos avisará si intentamos usar un estado que no sea estos tres.
export type Gender = "Female" | "Male" | "Genderless" | "unknown";
export type Species = "Alien" | "Human";
export type Status = "Alive" | "Dead" | "unknown";