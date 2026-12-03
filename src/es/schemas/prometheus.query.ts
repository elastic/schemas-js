/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, integer } from './_types.js'
import { PrometheusQueryResult } from './prometheus.js'

/**
 * Run a PromQL instant query.
 *
 * Evaluate a PromQL expression at a single instant and return vector data.
 * The endpoint mirrors the Prometheus `/api/v1/query` endpoint.
 *
 * GET requests send parameters in the query string.
 * On Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.
 * Form-encoded POST requests are accepted only on authenticated TLS connections.
 * If you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.
 */
export const PrometheusQueryRequest = z.object({
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  query: z.string().describe('The PromQL expression to evaluate.').meta({ found_in: 'query' }),
  time: z.string().describe('The evaluation instant, as an RFC 3339 timestamp or Unix time in seconds. Defaults to the current time.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of series to return. `0` means no limit from the request. The cluster can still truncate the response at `esql.query.timeseries_result_truncation_max_size`.').optional().meta({ found_in: 'query' }),
  timeout: z.string().describe('The evaluation timeout, as a number of seconds or a duration such as `30s`. It must be positive: `0` is rejected with status code `400`. The default and the maximum are the `xpack.prometheus.query.timeout` cluster setting. A request can only lower that cap. Set the cluster setting to `-1` to remove the default and the maximum; a positive `timeout` is then uncapped. When the timeout elapses, the response is `503` with `errorType` `timeout`.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusQueryRequest' })
export type PrometheusQueryRequest = z.infer<typeof PrometheusQueryRequest>

export const PrometheusQueryResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: PrometheusQueryResult,
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`.').optional()
}).meta({ id: 'PrometheusQueryResponse' })
export type PrometheusQueryResponse = z.infer<typeof PrometheusQueryResponse>
