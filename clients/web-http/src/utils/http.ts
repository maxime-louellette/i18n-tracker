import type { paths } from "@shared/types/pokeApi";
import createClient from "openapi-fetch";

export const pokeApi = createClient<paths>({ baseUrl: "https://pokeapi.co/" });
