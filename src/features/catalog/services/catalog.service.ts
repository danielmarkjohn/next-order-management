import { fetcher } from "@/shared/api/fetcher"
import {
  CatalogResponseDTO,
} from "../types/catalog.types"
import {
  transformCatalogItem,
} from "../transformers/catalog.transformer"

export async function getCatalogService() {
  const response =
    await fetcher<CatalogResponseDTO>({
      url: "/catalog/",
      method: "GET",
    })

  return response.data.map(
    transformCatalogItem
  )
}