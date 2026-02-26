// Pathway Framework Integration
// Configuration and utilities for connecting to Pathway backend

export interface PathwayConfig {
    baseUrl: string;
    apiKey?: string;
    timeout?: number;
}

export interface PathwayResponse<T = any> {
    data: T;
    timestamp: number;
    status: 'success' | 'error';
    message?: string;
}

class PathwayClient {
    private config: PathwayConfig;

    constructor(config: PathwayConfig) {
        this.config = {
            timeout: 30000,
            ...config,
        };
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<PathwayResponse<T>> {
        const url = `${this.config.baseUrl}${endpoint}`;
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (this.config.apiKey) {
            headers['Authorization'] = `Bearer ${this.config.apiKey}`;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

        try {
            const response = await fetch(url, {
                ...options,
                headers,
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return {
                data,
                timestamp: Date.now(),
                status: 'success',
            };
        } catch (error) {
            clearTimeout(timeoutId);
            return {
                data: null as T,
                timestamp: Date.now(),
                status: 'error',
                message: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }

    async get<T>(endpoint: string): Promise<PathwayResponse<T>> {
        return this.request<T>(endpoint, { method: 'GET' });
    }

    async post<T>(endpoint: string, data: any): Promise<PathwayResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put<T>(endpoint: string, data: any): Promise<PathwayResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async delete<T>(endpoint: string): Promise<PathwayResponse<T>> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }

    // Stream data from Pathway (for real-time updates)
    async stream<T>(
        endpoint: string,
        onData: (data: T) => void,
        onError?: (error: Error) => void
    ): Promise<() => void> {
        const url = `${this.config.baseUrl}${endpoint}`;
        const headers: HeadersInit = {
            'Accept': 'text/event-stream',
        };

        if (this.config.apiKey) {
            headers['Authorization'] = `Bearer ${this.config.apiKey}`;
        }

        const eventSource = new EventSource(url);

        eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                onData(data);
            } catch (error) {
                if (onError) {
                    onError(error as Error);
                }
            }
        };

        eventSource.onerror = (error) => {
            if (onError) {
                onError(new Error('EventSource failed'));
            }
        };

        // Return cleanup function
        return () => {
            eventSource.close();
        };
    }
}

// Default configuration
const defaultConfig: PathwayConfig = {
    baseUrl: import.meta.env.VITE_PATHWAY_API_URL || 'http://localhost:8000',
    apiKey: import.meta.env.VITE_PATHWAY_API_KEY,
};

export const pathwayClient = new PathwayClient(defaultConfig);

export default PathwayClient;
