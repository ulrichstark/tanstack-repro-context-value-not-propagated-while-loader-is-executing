import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/repro")({
    beforeLoad: () => {
        return { number: 42 };
    },
});
