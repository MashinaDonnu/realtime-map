import {EndpointResponse} from '@/common/types/endpoint-response.type';

export const responseBuilder = {
    success(payload: unknown): EndpointResponse {
        return {
            success: true,
            data: payload,
            error: null
        };
    },

    error(message: string): EndpointResponse {
        return {
            success: false,
            data: null,
            error: { message }
        };
    }
};
