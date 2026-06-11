import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/repro/")({
    component: RouteComponent,
    loader: async () => new Promise((resolve) => globalThis.setTimeout(resolve, 500)),
});

function RouteComponent() {
    const { number } = Route.useRouteContext();

    return (
        <>
            <p>number = {number}</p>
            <p>number = undefined? {number === undefined ? "yes" : "no"}</p>
        </>
    );
}
