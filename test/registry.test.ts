/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from 'vitest'
import { buildRequest, createRegistry } from '../src/registry.ts'
import { UnknownApiError } from '../src/registry.ts'
import { cloudConnectRegistry } from '../src/cloud-connect/tools/index.ts'
import type { ApiRegistryDefinition, ApiRegistryMeta } from '../src/registry.ts'

// ─────────────────────────────────────────────────────────────────────────────
// buildRequest

const searchDef: ApiRegistryDefinition = {
  name: 'search',
  namespace: undefined,
  description: 'Search documents',
  method: 'POST',
  path: '/{index}/_search',
  input: {
    type: 'object',
    properties: {
      index: { type: 'string', 'x-found-in': 'path' },
      q: { type: 'string', 'x-found-in': 'query' },
      size: { type: 'number', 'x-found-in': 'query' },
      query: { type: 'object', 'x-found-in': 'body' },
    },
  },
  destructive: false,
  readOnly: true,
}

const bulkDef: ApiRegistryDefinition = {
  name: 'bulk',
  description: 'Bulk indexing',
  method: 'POST',
  path: '/_bulk',
  bodyFormat: 'ndjson',
  input: {
    type: 'object',
    properties: {
      operations: { type: 'array', 'x-found-in': 'body' },
    },
  },
  destructive: false,
  readOnly: false,
}

describe('buildRequest', () => {
  const spaceDef: ApiRegistryDefinition = {
    name: 'get-thing',
    description: 'Get thing',
    method: 'GET',
    path: '/api/thing/{id}',
    input: {
      type: 'object',
      properties: {
        id: { type: 'string', 'x-found-in': 'path' },
        space_id: { type: 'string', 'x-found-in': 'space' },
      },
    },
    destructive: false,
    readOnly: true,
  }

  it('prefixes the path with /s/<space> for a non-default space', () => {
    const req = buildRequest(spaceDef, { id: '1', space_id: 'my space' })
    expect(req.path).toBe('/s/my%20space/api/thing/1')
    expect(req.querystring).toBeUndefined()
  })

  it('encodes path delimiters in the space', () => {
    expect(buildRequest(spaceDef, { id: '1', space_id: 'a/b?c#d' }).path).toBe('/s/a%2Fb%3Fc%23d/api/thing/1')
  })

  it.each(['default', '', null, undefined])('adds no prefix or querystring for space %j', (space) => {
    expect(buildRequest(spaceDef, { id: '1', space_id: space })).toEqual({ method: 'GET', path: '/api/thing/1' })
  })

  it('adds no prefix when space is omitted', () => {
    expect(buildRequest(spaceDef, { id: '1' }).path).toBe('/api/thing/1')
  })

  const catIndicesDef: ApiRegistryDefinition = {
    name: 'indices',
    namespace: 'cat',
    description: 'Cat indices',
    method: 'GET',
    path: '/_cat/indices/{index}',
    input: {
      type: 'object',
      'x-urls': [
        { path: '/_cat/indices', methods: ['GET'] },
        { path: '/_cat/indices/{index}', methods: ['GET'] },
      ],
      properties: { index: { type: 'string', 'x-found-in': 'path' } },
    },
    destructive: false,
    readOnly: true,
  }

  it('selects the index-free URL when index is omitted', () => {
    expect(buildRequest(catIndicesDef, {}).path).toBe('/_cat/indices')
  })

  it('selects the indexed URL when index is supplied', () => {
    expect(buildRequest(catIndicesDef, { index: 'logs' }).path).toBe('/_cat/indices/logs')
  })

  it('prefers definition.path over an equally specific x-urls entry', () => {
    const def: ApiRegistryDefinition = {
      ...catIndicesDef,
      path: '/{index}/_alias/{name}',
      input: {
        'x-urls': [
          { path: '/{index}/_aliases/{name}', methods: ['GET'] },
          { path: '/{index}/_alias/{name}', methods: ['GET'] },
        ],
        properties: {
          index: { type: 'string', 'x-found-in': 'path' },
          name: { type: 'string', 'x-found-in': 'path' },
        },
      },
    }
    expect(buildRequest(def, { index: 'i', name: 'n' }).path).toBe('/i/_alias/n')
  })

  it('does not select a route that drops a supplied path param', () => {
    const def: ApiRegistryDefinition = {
      ...catIndicesDef,
      path: '/_nodes/{node_id}/stats/{metric}/{index_metric}',
      input: {
        'x-urls': [
          { path: '/_nodes/{node_id}/stats', methods: ['GET'] },
          { path: '/_nodes/{node_id}/stats/{metric}/{index_metric}', methods: ['GET'] },
        ],
        properties: {
          node_id: { type: 'string', 'x-found-in': 'path' },
          metric: { type: 'string', 'x-found-in': 'path' },
          index_metric: { type: 'string', 'x-found-in': 'path' },
        },
      },
    }
    expect(buildRequest(def, { node_id: 'node-a', index_metric: 'store' }).path).toBe('/_nodes/node-a/stats/{metric}/store')
  })

  it('does not select a route whose placeholder is a body param', () => {
    const def: ApiRegistryDefinition = {
      ...catIndicesDef,
      path: '/_search/scroll',
      input: {
        'x-urls': [
          { path: '/_search/scroll', methods: ['GET'] },
          { path: '/_search/scroll/{scroll_id}', methods: ['GET'] },
        ],
        properties: { scroll_id: { type: 'string', 'x-found-in': 'body' } },
      },
    }
    const req = buildRequest(def, { scroll_id: 'abc' })
    expect(req.path).toBe('/_search/scroll')
    expect(req.body).toEqual({ scroll_id: 'abc' })
  })

  it('interpolates path params', () => {
    expect(buildRequest(searchDef, { index: 'my-index', query: { match_all: {} } }).path).toBe('/my-index/_search')
  })

  it('puts query params in querystring', () => {
    expect(buildRequest(searchDef, { index: 'logs', q: 'error', size: 10 }).querystring).toEqual({ q: 'error', size: 10 })
  })

  it('puts body params in body', () => {
    expect(buildRequest(searchDef, { index: 'logs', query: { term: { status: 'active' } } }).body).toEqual({ query: { term: { status: 'active' } } })
  })

  it('sends an x-body-root property as the whole body', () => {
    const def = { ...searchDef, input: { type: 'object', properties: { id: { 'x-found-in': 'path' }, body: { type: 'object', 'x-found-in': 'body', 'x-body-root': true } } } } as ApiRegistryDefinition
    expect(buildRequest(def, { body: { title: 'T', tabs: [] } }).body).toEqual({ title: 'T', tabs: [] })
  })

  it('encodes path param values', () => {
    expect(buildRequest(searchDef, { index: 'my index' }).path).toBe('/my%20index/_search')
  })

  it('skips undefined values', () => {
    expect(buildRequest(searchDef, { index: 'logs', q: undefined }).querystring).toBeUndefined()
  })

  it('does not include empty querystring', () => {
    expect(buildRequest(searchDef, { index: 'logs', query: {} }).querystring).toBeUndefined()
  })

  it('puts ndjson body in bulkBody', () => {
    const req = buildRequest(bulkDef, { operations: ['line1', 'line2'] })
    expect(req.bulkBody).toEqual({ operations: ['line1', 'line2'] })
    expect(req.body).toBeUndefined()
  })

  it('sends an x-body-root property as bulkBody for ndjson', () => {
    const def = { ...bulkDef, input: { type: 'object', properties: { operations: { type: 'array', 'x-found-in': 'body', 'x-body-root': true } } } } as ApiRegistryDefinition
    const req = buildRequest(def, { operations: ['line1', 'line2'] })
    expect(req.bulkBody).toEqual(['line1', 'line2'])
    expect(req.body).toBeUndefined()
  })

  it('uses querystring for unannotated params', () => {
    const def: ApiRegistryDefinition = { name: 'test', description: 'Test', method: 'GET', path: '/_test', destructive: false, readOnly: true }
    expect(buildRequest(def, { unknown: 'value' }).querystring).toEqual({ unknown: 'value' })
  })

  const headerDef: ApiRegistryDefinition = {
    name: 'delete-cluster',
    description: 'Disconnect a cluster',
    method: 'DELETE',
    path: '/api/v1/cloud-connected/clusters/{id}',
    input: {
      type: 'object',
      properties: {
        id: { type: 'string', 'x-found-in': 'path' },
        'If-Match': { type: 'string', 'x-found-in': 'header' },
        name: { type: 'string', 'x-found-in': 'body' },
      },
    },
    destructive: true,
    readOnly: false,
  }

  it('puts header params in headers', () => {
    const req = buildRequest(headerDef, { id: '../x?#', 'If-Match': 'etag\r\nX-Injected: 1', name: 'n' })
    expect(req.path).toBe('/api/v1/cloud-connected/clusters/..%2Fx%3F%23')
    expect(req.headers).toEqual({ 'If-Match': 'etag\r\nX-Injected: 1' })
    expect(req.querystring).toBeUndefined()
    expect(req.body).toEqual({ name: 'n' })
  })

  it('omits headers when the header param is absent', () => {
    const req = buildRequest(headerDef, { id: 'abc' })
    expect(req.headers).toBeUndefined()
    expect(req.querystring).toBeUndefined()
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// createRegistry

const manifest: readonly ApiRegistryMeta[] = [
  { id: 'indices.create', name: 'create', namespace: 'indices', description: 'Create index', namespaceFile: 'indices_create', destructive: false, readOnly: false },
  { id: 'search', name: 'search', namespace: null, description: 'Search', namespaceFile: 'search', destructive: false, readOnly: true },
  { id: 'query-rules.delete_rule', name: 'delete-rule', namespace: 'query-rules', description: 'Delete a query rule', namespaceFile: 'query_rules_delete_rule', destructive: true, readOnly: false },
]

const indicesCreateDef: ApiRegistryDefinition = {
  name: 'create', namespace: 'indices', description: 'Create index', method: 'PUT', path: '/{index}',
  input: { type: 'object', properties: { index: { type: 'string', 'x-found-in': 'path' } } },
  destructive: false,
  readOnly: false,
}
const searchApiDef: ApiRegistryDefinition = { name: 'search', description: 'Search', method: 'POST', path: '/_search', destructive: false, readOnly: true }
const deleteRuleDef: ApiRegistryDefinition = { name: 'delete-rule', namespace: 'query-rules', description: 'Delete a query rule', method: 'DELETE', path: '/_query_rules/{ruleset_id}/_rule/{rule_id}', destructive: true, readOnly: false }

const loader = async (namespaceFile: string): Promise<ApiRegistryDefinition[]> => {
  if (namespaceFile === 'indices_create') return [indicesCreateDef]
  if (namespaceFile === 'search') return [searchApiDef]
  if (namespaceFile === 'query_rules_delete_rule') return [deleteRuleDef]
  return []
}

describe('createRegistry', () => {
  it('exposes manifest', () => {
    const registry = createRegistry(manifest, loader)
    expect(registry.manifest.length).toBe(3)
    expect(registry.manifest[0]!.id).toBe('indices.create')
  })

  it('loadApi resolves a namespaced API', async () => {
    const registry = createRegistry(manifest, loader)
    const loaded = await registry.loadApi('indices.create')
    expect(loaded.definition.name).toBe('create')
    expect(loaded.definition.namespace).toBe('indices')
  })

  it('loadApi returns a working buildRequest', async () => {
    const registry = createRegistry(manifest, loader)
    const loaded = await registry.loadApi('indices.create')
    const req = loaded.buildRequest({ index: 'my-index' })
    expect(req.path).toBe('/my-index')
    expect(req.method).toBe('PUT')
  })

  it('loadApi resolves a root-level API', async () => {
    const registry = createRegistry(manifest, loader)
    const loaded = await registry.loadApi('search')
    expect(loaded.definition.name).toBe('search')
  })

  it('loadApi throws UnknownApiError for unknown id', async () => {
    const registry = createRegistry(manifest, loader)
    const err = await registry.loadApi('nonexistent').catch(e => e)
    expect(err).toBeInstanceOf(UnknownApiError)
    expect((err as UnknownApiError).id).toBe('nonexistent')
  })

  it('loadApi resolves multi-word API where id is snake_case but definition name is kebab-case', async () => {
    const registry = createRegistry(manifest, loader)
    const loaded = await registry.loadApi('query-rules.delete_rule')
    expect(loaded.definition.name).toBe('delete-rule')
    expect(loaded.definition.namespace).toBe('query-rules')
  })
})

describe('cloud connect If-Match', () => {
  it('sends If-Match as a header on delete-cluster', async () => {
    const loaded = await cloudConnectRegistry.loadApi('clusters.delete-cluster')
    const req = loaded.buildRequest({ id: '../x?#', 'If-Match': 'etag' })
    expect(req.path).toBe('/api/v1/cloud-connected/clusters/..%2Fx%3F%23')
    expect(req.headers).toEqual({ 'If-Match': 'etag' })
    expect(req.querystring).toBeUndefined()
    expect(req.body).toBeUndefined()
  })

  it('leaves If-Match off the request when it is omitted', async () => {
    const loaded = await cloudConnectRegistry.loadApi('clusters.patch-cluster')
    const req = loaded.buildRequest({ id: 'c1', name: 'renamed' })
    expect(req.headers).toBeUndefined()
    expect(req.body).toEqual({ name: 'renamed' })
  })
})
