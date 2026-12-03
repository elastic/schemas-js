/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, integer } from './_types.js'

/**
 * Find Prometheus series.
 *
 * Get the time series that match the given selectors.
 * The endpoint mirrors the Prometheus `/api/v1/series` endpoint.
 *
 * GET requests send parameters in the query string.
 * On Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.
 * Form-encoded POST requests are accepted only on authenticated TLS connections.
 * If you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.
 */
export const PrometheusSeriesRequest = z.object({
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  match: z.array(z.string()).describe('Repeated series selectors, for example `up{job="prometheus"}`. At least one is required.').meta({ found_in: 'query' }),
  start: z.string().describe('The start of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to 24 hours before `end`.').optional().meta({ found_in: 'query' }),
  end: z.string().describe('The end of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to the current time.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of series to return. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusSeriesRequest' })
export type PrometheusSeriesRequest = z.infer<typeof PrometheusSeriesRequest>

export const PrometheusSeriesResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.array(z.record(z.string(), z.string())).describe('The label sets of the matching series.'),
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`.').optional()
}).meta({ id: 'PrometheusSeriesResponse' })
export type PrometheusSeriesResponse = z.infer<typeof PrometheusSeriesResponse>
