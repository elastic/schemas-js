/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ApiRegistryMeta {
  readonly id: string
  readonly name: string
  readonly namespace: string | null
  readonly description: string
  readonly namespaceFile: string
  readonly destructive: boolean
  readonly readOnly: boolean
  readonly availability?: {
    stack?: { stability?: string; since?: string; visibility?: string }
    serverless?: { stability?: string; since?: string; visibility?: string }
  }
}

export interface ApiRequest {
  readonly method: string
  readonly path: string
  readonly querystring?: Record<string, unknown>
  readonly headers?: Record<string, unknown>
  readonly body?: unknown
  readonly bulkBody?: unknown
  readonly multipartFields?: Record<string, string>
}

export interface ApiRegistryDefinition {
  readonly name: string
  readonly namespace?: string | null
  readonly description: string
  readonly method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD'
  readonly path: string
  readonly input?: Record<string, unknown>
  readonly bodyFormat?: 'json' | 'ndjson'
  readonly responseType?: 'json' | 'text' | 'ndjson'
  readonly destructive: boolean
  readonly readOnly: boolean
}

export interface LoadedApi {
  readonly definition: ApiRegistryDefinition
  buildRequest: (input: Record<string, unknown>) => ApiRequest
}

export interface ApiRegistry {
  readonly manifest: readonly ApiRegistryMeta[]
  loadApi(id: string): Promise<LoadedApi>
}

export class UnknownApiError extends Error {
  readonly id: string
  constructor (id: string) {
    super(`Unknown API: ${id}`)
    this.id = id
    this.name = 'UnknownApiError'
  }
}

interface ApiUrl {
  path: string
  methods: string[]
}

// route whose placeholders are exactly the supplied path params; definition.path wins ties and is the fallback
function selectPath (definition: ApiRegistryDefinition, input: Record<string, unknown>): string {
  const urls = (definition.input?.['x-urls'] ?? []) as ApiUrl[]
  const props = (definition.input?.properties ?? {}) as Record<string, Record<string, unknown>>
  const supplied = Object.keys(props).filter(k => props[k]!['x-found-in'] === 'path' && input[k] !== undefined)
  const candidates = [definition.path, ...urls.filter(u => u.methods.includes(definition.method)).map(u => u.path)]
  return candidates.find(path => {
    const params = [...path.matchAll(/\{([^}]+)\}/g)].map(m => m[1]!)
    return params.length === supplied.length && params.every(p => supplied.includes(p))
  }) ?? definition.path
}

export function buildRequest (
  definition: ApiRegistryDefinition,
  input: Record<string, unknown>
): ApiRequest {
  let path = selectPath(definition, input)
  const querystring: Record<string, unknown> = {}
  const headers: Record<string, unknown> = {}
  const body: Record<string, unknown> = {}
  let rootBody: unknown
  let space: string | undefined

  const props = (definition.input?.properties ?? {}) as Record<string, Record<string, unknown>>

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue
    const propSchema = props[key]
    const foundIn = propSchema?.['x-found-in']

    if (foundIn === 'path') {
      path = path.replace(`{${key}}`, encodeURIComponent(String(value)))
    } else if (foundIn === 'space') {
      if (value !== null) space = String(value)
    } else if (foundIn === 'query') {
      querystring[key] = value
    } else if (foundIn === 'header') {
      headers[key] = value
    } else if (foundIn === 'body' && propSchema?.['x-body-root'] === true) {
      rootBody = value
    } else if (foundIn === 'body') {
      body[key] = value
    } else {
      querystring[key] = value
    }
  }

  // Kibana addresses non-default spaces with a `/s/<space>` path prefix
  if (space != null && space !== '' && space !== 'default') path = `/s/${encodeURIComponent(space)}${path}`

  const result: {
    method: string
    path: string
    querystring?: Record<string, unknown>
    headers?: Record<string, unknown>
    body?: unknown
    bulkBody?: unknown
  } = { method: definition.method, path }

  if (Object.keys(querystring).length > 0) result.querystring = querystring
  if (Object.keys(headers).length > 0) result.headers = headers

  if (rootBody !== undefined) {
    if (definition.bodyFormat === 'ndjson') result.bulkBody = rootBody
    else result.body = rootBody
  } else if (definition.bodyFormat === 'ndjson') {
    if (Object.keys(body).length > 0) result.bulkBody = body
  } else if (Object.keys(body).length > 0) {
    result.body = body
  }

  return result
}

export function createRegistry (
  manifest: readonly ApiRegistryMeta[],
  loader: (namespaceFile: string) => Promise<ApiRegistryDefinition[]>
): ApiRegistry {
  return {
    manifest,
    async loadApi (id: string): Promise<LoadedApi> {
      const meta = manifest.find((m) => m.id === id)
      if (meta == null) throw new UnknownApiError(id)

      const definitions = await loader(meta.namespaceFile)
      const definition = definitions.find((d) => {
        const defId = d.namespace != null ? `${d.namespace}.${d.name}` : d.name
        const metaId = meta.namespace != null ? `${meta.namespace}.${meta.name}` : meta.name
        return defId === metaId
      })
      if (definition == null) throw new UnknownApiError(id)

      return {
        definition,
        buildRequest: (input: Record<string, unknown>): ApiRequest =>
          buildRequest(definition, input),
      }
    },
  }
}
