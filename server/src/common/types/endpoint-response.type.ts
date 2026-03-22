export interface EndpointResponse {
    success: boolean;
    data: unknown | null;
    error: EndpointResponseError | null;
}

export interface EndpointResponseError {
    message: string
}
