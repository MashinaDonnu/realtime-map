export interface ServerResponse<D> {
    success: boolean;
    data: D | null;
    error: EndpointResponseError | null;
}

export interface EndpointResponseError {
    message: string
}
