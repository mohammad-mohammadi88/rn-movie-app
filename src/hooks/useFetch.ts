import { useEffect, useState } from "react";

interface Return<E> {
    data: E | null;
    error: Error | null;
    loading: boolean;
    reset: () => void;
    refetch: () => Promise<Omit<Return<E>, "reset" | "refetch">>;
}
const useFetch = <T>(
    fetchFunction: () => Promise<T>,
    autoFetch: boolean = true
): Return<T> => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const fetcher = async (): Promise<Omit<Return<T>, "reset" | "refetch">> => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchFunction();
            setData(result);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err
                    : new Error("unexpected error while getting data")
            );
        } finally {
            setLoading(false);
            return {
                data,
                loading,
                error,
            };
        }
    };
    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    };

    useEffect(() => {
        if (autoFetch) fetcher();
    }, []);

    return {
        data,
        error,
        loading,
        refetch: fetcher,
        reset,
    };
};

export default useFetch;
