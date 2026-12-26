import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/japones/index.html");
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <a href="/japones/index.html">Abrir a página Rota Japão</a>
    </div>
  );
}
