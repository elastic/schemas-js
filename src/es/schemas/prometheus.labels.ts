/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, integer } from './_types.js'

/**
 * Get Prometheus label names.
 *
 * Get the sorted names of the labels present on the matching time series.
 * The endpoint mirrors the Prometheus `/api/v1/labels` endpoint.
 *
 * GET requests send parameters in the query string.
 * On Serverless and on Elasticsearch 9.5.0 and later, POST requests send the same parameters as an `application/x-www-form-urlencoded` body.
 * Form-encoded POST requests are accepted only on authenticated TLS connections.
 * If you send the same parameter in both the query string and the form body, the API returns `400` with the standard Elasticsearch error body.
 */
export const PrometheusLabelsRequest = z.object({
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  match: z.array(z.string()).describe('Repeated series selectors, for example `up{job="prometheus"}`. If you omit all of them, every series in the time range is considered.').optional().meta({ found_in: 'query' }),
  start: z.string().describe('The start of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to 24 hours before `end`.').optional().meta({ found_in: 'query' }),
  end: z.string().describe('The end of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to the current time.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of label names to return. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusLabelsRequest' })
export type PrometheusLabelsRequest = z.infer<typeof PrometheusLabelsRequest>

export const PrometheusLabelsResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.array(z.string()).describe('The sorted label names.'),
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`.').optional()
}).meta({ id: 'PrometheusLabelsResponse' })
export type PrometheusLabelsResponse = z.infer<typeof PrometheusLabelsResponse>
