/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, double } from './_types.js'

export const PrometheusQueryExemplarsExemplar = z.object({
  labels: z.record(z.string(), z.string()).describe('The labels of the exemplar, such as `trace_id`.'),
  value: z.string().describe('The exemplar value, as a string.'),
  timestamp: z.lazy(() => double).describe('The exemplar timestamp, in Unix seconds.')
}).meta({ id: 'PrometheusQueryExemplarsExemplar' })
export type PrometheusQueryExemplarsExemplar = z.infer<typeof PrometheusQueryExemplarsExemplar>

export const PrometheusQueryExemplarsExemplarSeries = z.object({
  seriesLabels: z.record(z.string(), z.string()).describe('The labels of the series that the exemplars belong to.'),
  exemplars: z.array(PrometheusQueryExemplarsExemplar)
}).meta({ id: 'PrometheusQueryExemplarsExemplarSeries' })
export type PrometheusQueryExemplarsExemplarSeries = z.infer<typeof PrometheusQueryExemplarsExemplarSeries>

/**
 * Query Prometheus exemplars.
 *
 * Get the exemplars of the series selected by a PromQL expression over a time range.
 * The endpoint mirrors the Prometheus `/api/v1/query_exemplars` endpoint.
 *
 * GET requests send parameters in the query string.
 * POST requests send the same parameters as an `application/x-www-form-urlencoded` body.
 * Form-encoded POST requests are accepted only on authenticated TLS connections.
 * If you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.
 */
export const PrometheusQueryExemplarsRequest = z.object({
  index: z.lazy(() => IndexName).describe('An index expression that restricts which metrics indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name. The call also reads `exemplars-*` data streams derived from metrics data streams in that scope: for each `metrics-<name>` data stream, it reads `exemplars-<name>`. A standalone time-series index, such as `metrics-prod`, has no matching exemplars data stream. Privileges must cover those exemplars streams as well.').optional().meta({ found_in: 'path' }),
  query: z.string().describe('The PromQL expression that selects the series.').meta({ found_in: 'query' }),
  start: z.string().describe('The start of the range, as an RFC 3339 timestamp or Unix time in seconds.').meta({ found_in: 'query' }),
  end: z.string().describe('The end of the range, as an RFC 3339 timestamp or Unix time in seconds.').meta({ found_in: 'query' }),
  timeout: z.string().describe('The evaluation timeout, as a number of seconds or a duration such as `30s`. It must be positive: `0` is rejected with status code `400`. The default and the maximum are the `xpack.prometheus.query.timeout` cluster setting. A request can only lower that cap. Set the cluster setting to `-1` to remove the default and the maximum; a positive `timeout` is then uncapped. When the timeout elapses, the response is `503` with `errorType` `timeout`.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusQueryExemplarsRequest' })
export type PrometheusQueryExemplarsRequest = z.infer<typeof PrometheusQueryExemplarsRequest>

export const PrometheusQueryExemplarsResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.array(PrometheusQueryExemplarsExemplarSeries).describe('The exemplars, grouped by series.')
}).meta({ id: 'PrometheusQueryExemplarsResponse' })
export type PrometheusQueryExemplarsResponse = z.infer<typeof PrometheusQueryExemplarsResponse>
