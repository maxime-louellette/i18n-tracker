import { pokeApi } from "@/utils/http";
import { assertIsDefined } from "@shared/lib/utils";
import { useQuery } from "@tanstack/react-query";

/**
 * Sample react-query mutation
 * @see https://tanstack.com/query/latest/docs/framework/react/guides/mutations
 */
export function usePokemon(id: string) {
  return useQuery({
    queryKey: ["pokemon", id],
    queryFn: async () => {
      const res = await pokeApi.GET("/api/v2/pokemon/{id}/", {
        params: { path: { id: id } },
      });

      assertIsDefined(res.data);

      return res.data;
    },
  });
}
