/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { ClusterStatistics, ErrorCause, ExpandWildcards, Id, Indices, Routing, ScrollId, SearchType, ShardStatistics, SuggestionName, double, integer, long } from './_types.js'
import { SearchHitsMetadata, SearchProfile, SearchSearchRequestBody, SearchSuggest } from './search.js'

export const ProjectRouting = z.string().meta({ id: 'ProjectRouting' })
export type ProjectRouting = z.infer<typeof ProjectRouting>

export const MsearchMultiSearchItem = z.object({
  took: z.lazy(() => long).describe('The number of milliseconds it took Elasticsearch to run the request. This value is calculated by measuring the time elapsed between receipt of a request on the coordinating node and the time at which the coordinating node is ready to send the response. It includes: * Communication time between the coordinating node and data nodes * Time the request spends in the search thread pool, queued for execution * Actual run time It does not include: * Time needed to send the request to Elasticsearch * Time needed to serialize the JSON response * Time needed to send the response to a client'),
  timed_out: z.boolean().describe('If `true`, the request timed out before completion; returned results may be partial or empty.'),
  _shards: z.lazy(() => ShardStatistics).describe('A count of shards used for the request.'),
  hits: z.lazy(() => SearchHitsMetadata).describe('The returned documents and metadata.'),
  aggregations: z.any().optional(),
  _clusters: z.lazy(() => ClusterStatistics).optional(),
  fields: z.record(z.string(), z.any()).optional(),
  max_score: z.lazy(() => double).optional(),
  num_reduce_phases: z.lazy(() => long).optional(),
  profile: z.lazy(() => SearchProfile).optional(),
  pit_id: z.lazy(() => Id).describe('An updated identifier for the point-in-time that was searched. IMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied. Always use the most recently-received PIT identifier for the next request. If you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses. In that case, use any of these values for later requests, preferring more recently-received values whenever possible.').optional(),
  _scroll_id: z.lazy(() => ScrollId).describe('The identifier for the search and its search context. You can use this scroll ID with the scroll API to retrieve the next batch of search results for the request. This property is returned only if the `scroll` query parameter is specified in the request.').optional(),
  suggest: z.record(z.lazy(() => SuggestionName), z.array(z.lazy(() => SearchSuggest))).optional(),
  terminated_early: z.boolean().optional(),
  status: z.lazy(() => integer)
}).meta({ id: 'MsearchMultiSearchItem' })
export type MsearchMultiSearchItem = z.infer<typeof MsearchMultiSearchItem>

/** The response returned by Elasticsearch when request execution did not succeed. */
export const ErrorResponseBase = z.object({
  error: z.lazy(() => ErrorCause),
  status: z.lazy(() => integer)
}).meta({ id: 'ErrorResponseBase' })
export type ErrorResponseBase = z.infer<typeof ErrorResponseBase>

export const MsearchResponseItem = z.union([MsearchMultiSearchItem, ErrorResponseBase]).meta({ id: 'MsearchResponseItem' })
export type MsearchResponseItem = z.infer<typeof MsearchResponseItem>

export const MsearchMultiSearchResult = z.object({
  took: z.lazy(() => long),
  responses: z.array(MsearchResponseItem)
}).meta({ id: 'MsearchMultiSearchResult' })
export type MsearchMultiSearchResult = z.infer<typeof MsearchMultiSearchResult>

/** Contains parameters used to limit or change the subsequent search body request. */
export const MsearchMultisearchHeader = z.object({
  allow_no_indices: z.boolean().describe('A setting that does two separate checks on the index expression. If `false`, the request returns an error (1) if any wildcard expression (including `_all` and `*`) resolves to zero matching indices or (2) if the complete set of resolved indices, aliases or data streams is empty after all expressions are evaluated. If `true`, index expressions that resolve to no indices are allowed and the request returns an empty result.').optional(),
  expand_wildcards: z.lazy(() => ExpandWildcards).optional(),
  ignore_unavailable: z.boolean().describe('If `false`, the request returns an error if it targets a concrete (non-wildcarded) index, alias, or data stream that is missing, closed, or otherwise unavailable. If `true`, unavailable concrete targets are silently ignored.').optional(),
  index: z.lazy(() => Indices).optional(),
  preference: z.string().optional(),
  project_routing: z.lazy(() => ProjectRouting).optional(),
  request_cache: z.boolean().optional(),
  routing: z.string().describe('A custom value used to route operations to a specific shard, or multiple comma separated values. Not allowed when `index.slice.enabled` is `true` for the target index; use `_slice` instead.').optional(),
  search_type: z.lazy(() => SearchType).optional(),
  ccs_minimize_roundtrips: z.boolean().optional(),
  allow_partial_search_results: z.boolean().optional(),
  ignore_throttled: z.boolean().optional()
}).meta({ id: 'MsearchMultisearchHeader' })
export type MsearchMultisearchHeader = z.infer<typeof MsearchMultisearchHeader>

export const MsearchRequestItem = z.union([MsearchMultisearchHeader, z.lazy(() => SearchSearchRequestBody)]).meta({ id: 'MsearchRequestItem' })
export type MsearchRequestItem = z.infer<typeof MsearchRequestItem>

/**
 * Run multiple searches.
 *
 * The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.
 * The structure is as follows:
 *
 * ```
 * header\n
 * body\n
 * header\n
 * body\n
 * ```
 *
 * This structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.
 *
 * IMPORTANT: The final line of data must end with a newline character `\n`.
 * Each newline character may be preceded by a carriage return `\r`.
 * When sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.
 */
export const MsearchRequest = z.object({
  index: z.lazy(() => Indices).describe('Comma-separated list of data streams, indices, and index aliases to search.').optional().meta({ found_in: 'path' }),
  allow_no_indices: z.boolean().describe('A setting that does two separate checks on the index expression. If `false`, the request returns an error (1) if any wildcard expression (including `_all` and `*`) resolves to zero matching indices or (2) if the complete set of resolved indices, aliases or data streams is empty after all expressions are evaluated. If `true`, index expressions that resolve to no indices are allowed and the request returns an empty result.').optional().meta({ found_in: 'query' }),
  ccs_minimize_roundtrips: z.boolean().describe('If true, network roundtrips between the coordinating node and remote clusters are minimized for cross-cluster search requests.').optional().meta({ found_in: 'query' }),
  expand_wildcards: z.lazy(() => ExpandWildcards).describe('Type of index that wildcard expressions can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams.').optional().meta({ found_in: 'query' }),
  ignore_throttled: z.boolean().describe('If true, concrete, expanded or aliased indices are ignored when frozen.').optional().meta({ found_in: 'query' }),
  ignore_unavailable: z.boolean().describe('If `false`, the request returns an error if it targets a concrete (non-wildcarded) index, alias, or data stream that is missing, closed, or otherwise unavailable. If `true`, unavailable concrete targets are silently ignored.').optional().meta({ found_in: 'query' }),
  include_named_queries_score: z.boolean().describe('Indicates whether hit.matched_queries should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false) This functionality reruns each named query on every hit in a search response. Typically, this adds a small overhead to a request. However, using computationally expensive named queries on a large number of hits may add significant overhead.').optional().meta({ found_in: 'query' }),
  max_concurrent_searches: z.lazy(() => integer).describe('Maximum number of concurrent searches the multi search API can execute. Defaults to `max(1, (# of data nodes * min(search thread pool size, 10)))`.').optional().meta({ found_in: 'query' }),
  max_concurrent_shard_requests: z.lazy(() => integer).describe('Maximum number of concurrent shard requests that each sub-search request executes per node.').optional().meta({ found_in: 'query' }),
  pre_filter_shard_size: z.lazy(() => long).describe('Defines a threshold that enforces a pre-filter roundtrip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter roundtrip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method i.e., if date filters are mandatory to match but the shard bounds and the query are disjoint.').optional().meta({ found_in: 'query' }),
  rest_total_hits_as_int: z.boolean().describe('If true, hits.total are returned as an integer in the response. Defaults to false, which returns an object.').optional().meta({ found_in: 'query' }),
  routing: z.lazy(() => Routing).describe('Custom routing value used to route search operations to a specific shard. Not allowed when `index.slice.enabled` is `true` for the target index; use `_slice` instead.').optional().meta({ found_in: 'query' }),
  search_type: z.lazy(() => SearchType).describe('Indicates whether global term and document frequencies should be used when scoring returned documents.').optional().meta({ found_in: 'query' }),
  typed_keys: z.boolean().describe('Specifies whether aggregation and suggester names should be prefixed by their respective types in the response.').optional().meta({ found_in: 'query' }),
  searches: z.array(MsearchRequestItem).meta({ found_in: 'body' })
}).meta({ id: 'MsearchRequest' })
export type MsearchRequest = z.infer<typeof MsearchRequest>

export const MsearchResponse = MsearchMultiSearchResult.meta({ id: 'MsearchResponse' })
export type MsearchResponse = z.infer<typeof MsearchResponse>
