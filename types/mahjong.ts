export type TileType = "man" | "pin" | "sou" | "honor";
export type TileValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type HonorValue =
  | "east"
  | "south"
  | "west"
  | "north"
  | "white"
  | "green"
  | "red";

export interface Tile {
  type: TileType;
  value: TileValue | HonorValue;
  id: string;
  isRed?: boolean;
}

export type MeldType = "pon" | "chi" | "kan" | "ankan";

export interface Meld {
  type: MeldType;
  tiles: Tile[];
  fromPlayer?: string;
}

export type WindType = "east" | "south" | "west" | "north";

export interface Player {
  id: string;
  name: string;
  hand: Tile[];
  discards: Tile[];
  melds: Meld[];
  score: number;
  wind: WindType;
}

export type GamePhase = "waiting" | "playing" | "finished";
export type WinType = "ron" | "tsumo";

export interface GameState {
  roomId: string;
  players: Player[];
  wall: Tile[];
  doraIndicators: Tile[];
  currentPlayerIndex: number;
  phase: GamePhase;
  round: number;
  prevailingWind: "east" | "south";
  lastDiscardedTile?: Tile;
  lastDiscardedBy?: string;
  winner?: string;
  winType?: WinType;
  yakuList?: string[];
  han?: number;
  fu?: number;
  points?: number;
}

export type ActionType =
  | "draw"
  | "discard"
  | "pon"
  | "chi"
  | "kan"
  | "ron"
  | "tsumo"
  | "skip";

export interface GameAction {
  type: ActionType;
  playerId: string;
  tile?: Tile;
  tiles?: Tile[];
  timestamp: number;
}
