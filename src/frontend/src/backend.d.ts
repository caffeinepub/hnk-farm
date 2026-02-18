import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type FruitType = {
    __kind__: "other";
    other: string;
} | {
    __kind__: "cherries";
    cherries: null;
} | {
    __kind__: "apples";
    apples: null;
} | {
    __kind__: "pears";
    pears: null;
} | {
    __kind__: "plums";
    plums: null;
};
export interface DirectCircleRequest {
    id: bigint;
    name: string;
    submittedBy: Principal;
    email: string;
    message: string;
    timestamp: bigint;
    preferredFruit: FruitType;
}
export interface UserProfile {
    name: string;
    email: string;
}
export interface HarvestReservation {
    id: bigint;
    contactInfo: string;
    submittedBy: Principal;
    productType: FruitType;
    timestamp: bigint;
    quantity: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllDirectCircleRequests(): Promise<Array<DirectCircleRequest>>;
    getAllHarvestReservations(): Promise<Array<HarvestReservation>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitDirectCircleRequest(name: string, email: string, message: string, preferredFruit: FruitType): Promise<bigint>;
    submitHarvestReservation(productType: FruitType, quantity: bigint, contactInfo: string): Promise<bigint>;
}
