'use client'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReactNode } from "react"

interface Props {
    children: React.ReactNode;
}
export default function LayoutWrapper({ children }: Props) {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <ReactQueryDevtools initialIsOpen={false} />
            {children}
        </QueryClientProvider>
    )
}