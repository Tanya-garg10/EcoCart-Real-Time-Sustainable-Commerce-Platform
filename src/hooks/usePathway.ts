// React hooks for Pathway integration
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { pathwayClient, PathwayResponse } from '@/lib/pathway';

// Hook for fetching data from Pathway
export function usePathwayQuery<T>(
    endpoint: string,
    options?: {
        enabled?: boolean;
        refetchInterval?: number;
    }
) {
    return useQuery({
        queryKey: ['pathway', endpoint],
        queryFn: async () => {
            const response = await pathwayClient.get<T>(endpoint);
            if (response.status === 'error') {
                throw new Error(response.message);
            }
            return response.data;
        },
        enabled: options?.enabled,
        refetchInterval: options?.refetchInterval,
    });
}

// Hook for mutations (POST, PUT, DELETE)
export function usePathwayMutation<TData = any, TVariables = any>(
    endpoint: string,
    method: 'POST' | 'PUT' | 'DELETE' = 'POST'
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (variables: TVariables) => {
            let response: PathwayResponse<TData>;

            if (method === 'POST') {
                response = await pathwayClient.post<TData>(endpoint, variables);
            } else if (method === 'PUT') {
                response = await pathwayClient.put<TData>(endpoint, variables);
            } else {
                response = await pathwayClient.delete<TData>(endpoint);
            }

            if (response.status === 'error') {
                throw new Error(response.message);
            }
            return response.data;
        },
        onSuccess: () => {
            // Invalidate related queries
            queryClient.invalidateQueries({ queryKey: ['pathway'] });
        },
    });
}

// Hook for real-time streaming data
export function usePathwayStream<T>(
    endpoint: string,
    options?: {
        enabled?: boolean;
    }
) {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<Error | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (options?.enabled === false) {
            return;
        }

        setIsConnected(true);

        const cleanup = pathwayClient.stream<T>(
            endpoint,
            (newData) => {
                setData(newData);
                setError(null);
            },
            (err) => {
                setError(err);
                setIsConnected(false);
            }
        );

        return () => {
            cleanup.then(fn => fn());
            setIsConnected(false);
        };
    }, [endpoint, options?.enabled]);

    return { data, error, isConnected };
}
