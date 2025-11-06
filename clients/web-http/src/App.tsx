/** For global style */
import { Loader } from "@astus/design-system/src/ui/spinner";
import { usePokemon } from "./hooks/usePokemon";

export function App() {
  const { data, isPending, isError, isSuccess, error } = usePokemon("cubone");

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="w-full h-[100vh] flex flex-col items-center justify-center gap-4 p-4">{isSuccess && data.name}</div>
  );
}
