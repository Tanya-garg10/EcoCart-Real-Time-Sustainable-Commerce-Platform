// Example page demonstrating Pathway integration
import { useState } from 'react';
import { usePathwayQuery, usePathwayMutation, usePathwayStream } from '@/hooks/usePathway';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';

const PathwayDemo = () => {
    const [inputValue, setInputValue] = useState('');

    // Example: Fetch data from Pathway
    const { data, isLoading, error, refetch } = usePathwayQuery<any>('/api/data', {
        enabled: true,
    });

    // Example: Send data to Pathway
    const mutation = usePathwayMutation('/api/process');

    // Example: Real-time streaming
    const { data: streamData, isConnected } = usePathwayStream<any>('/api/stream', {
        enabled: true,
    });

    const handleSubmit = () => {
        mutation.mutate({ input: inputValue });
    };

    return (
        <div className="container mx-auto py-8 space-y-6">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold">Pathway Framework Integration</h1>
                <p className="text-muted-foreground">
                    Real-time data processing with Pathway
                </p>
            </div>

            {/* Query Example */}
            <Card>
                <CardHeader>
                    <CardTitle>Data Query</CardTitle>
                    <CardDescription>Fetch data from Pathway backend</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isLoading && (
                        <div className="flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Loading...</span>
                        </div>
                    )}
                    {error && (
                        <div className="text-red-500">Error: {error.message}</div>
                    )}
                    {data && (
                        <pre className="bg-muted p-4 rounded-lg overflow-auto">
                            {JSON.stringify(data, null, 2)}
                        </pre>
                    )}
                    <Button onClick={() => refetch()}>Refresh Data</Button>
                </CardContent>
            </Card>

            {/* Mutation Example */}
            <Card>
                <CardHeader>
                    <CardTitle>Data Processing</CardTitle>
                    <CardDescription>Send data to Pathway for processing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex gap-2">
                        <Input
                            placeholder="Enter data to process..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                        <Button
                            onClick={handleSubmit}
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Processing
                                </>
                            ) : (
                                'Process'
                            )}
                        </Button>
                    </div>
                    {mutation.isSuccess && (
                        <div className="text-green-600">
                            Success! Result: {JSON.stringify(mutation.data)}
                        </div>
                    )}
                    {mutation.isError && (
                        <div className="text-red-500">
                            Error: {mutation.error.message}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Streaming Example */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        Real-time Stream
                        <Badge variant={isConnected ? 'default' : 'secondary'}>
                            {isConnected ? 'Connected' : 'Disconnected'}
                        </Badge>
                    </CardTitle>
                    <CardDescription>Live data updates from Pathway</CardDescription>
                </CardHeader>
                <CardContent>
                    {streamData ? (
                        <pre className="bg-muted p-4 rounded-lg overflow-auto">
                            {JSON.stringify(streamData, null, 2)}
                        </pre>
                    ) : (
                        <p className="text-muted-foreground">Waiting for data...</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default PathwayDemo;
