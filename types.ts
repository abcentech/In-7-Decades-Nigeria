
export interface PortionBlueprint {
    steps: string[];
}

export interface GroundedSource {
    uri: string;
    title: string;
}

export interface GroundedResponse {
    text: string;
    sources: GroundedSource[];
}
