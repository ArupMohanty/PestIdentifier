import { useState } from 'react';

const usePestDetection = () => {
    const [pestType, setPestType] = useState<string | null>(null);
    const [isIdentifying, setIsIdentifying] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const identifyPest = async (input: string) => {
        setIsIdentifying(true);
        setError(null);
        try {
            // Simulate an API call to identify the pest
            const response = await fetch(`/api/identify-pest?input=${input}`);
            if (!response.ok) {
                throw new Error('Failed to identify pest');
            }
            const data = await response.json();
            setPestType(data.pestType);
        } catch (err) {
            // Type-safe error handling for 'unknown' type in catch blocks
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setIsIdentifying(false);
        }
    };

    return {
        pestType,
        isIdentifying,
        error,
        identifyPest,
    };
};

export default usePestDetection;