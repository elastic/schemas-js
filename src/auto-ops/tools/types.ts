/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

export type { ApiRegistry, ApiRegistryMeta } from '../../registry.ts'

import type { JsonSchemaObject } from '../../json-schema.ts'

/** Valid HTTP methods for AutoOps API requests. */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD'

/**
 * Declarative description of a single AutoOps API endpoint.
 */
export interface AutoOpsApiDefinition {
  /** kebab-case command name (e.g. `"search-insights"`, `"get-insight-by-id"`) */
  name: string
  /** AutoOps namespace (e.g. `"insights"`). */
  namespace: string
  /** human-readable description for `--help` text */
  description: string
  /** HTTP method */
  method: HttpMethod
  /** URL path template; path parameters use `{param}` syntax */
  path: string
  /**
   * JSON Schema object describing all accepted parameters.
   * Every top-level property under `properties` must carry an `x-found-in` annotation:
   * - `"path"` is interpolated into the URL path template
   * - `"query"` is sent as a URL querystring parameter
   * - `"body"` is included in the request body (default when absent)
   */
  input?: JsonSchemaObject
  /** When 'ndjson', the success response is newline-delimited JSON (parsed into an array). */
  responseType?: 'ndjson'
  /** Marks an operation as destructive (delete, update, etc.). */
  destructive: boolean
  /**
   * Marks an operation as read-only: GET/HEAD reads and search-style calls that mutate nothing.
   * Never true together with `destructive`.
   */
  readOnly: boolean
}
