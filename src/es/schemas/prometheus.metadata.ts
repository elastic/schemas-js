/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, integer } from './_types.js'

export const PrometheusMetadataMetricMetadata = z.object({
  type: z.string().describe('The metric type, such as `counter`, `gauge` or `histogram`.'),
  help: z.string().describe('The help text. It is always an empty string.'),
  unit: z.string().describe('The metric unit, or an empty string if there is none.')
}).meta({ id: 'PrometheusMetadataMetricMetadata' })
export type PrometheusMetadataMetricMetadata = z.infer<typeof PrometheusMetadataMetricMetadata>

/**
 * Get Prometheus metric metadata.
 *
 * Get the type and unit of the metrics in time series data streams, over a 24-hour lookback unless `esql.query.metrics_info_max_time_range` is set below 24 hours on Elasticsearch 9.7.0 and later.
 * The `help` field is always an empty string.
 * The endpoint mirrors the Prometheus `/api/v1/metadata` endpoint, without `match[]`, `start` and `end`.
 */
export const PrometheusMetadataRequest = z.object({
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  metric: z.string().describe('Restricts the response to one metric name.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of distinct metrics to return. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' }),
  limit_per_metric: z.lazy(() => integer).describe('The maximum number of metadata entries to return for each metric. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusMetadataRequest' })
export type PrometheusMetadataRequest = z.infer<typeof PrometheusMetadataRequest>

export const PrometheusMetadataResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.record(z.string(), z.array(PrometheusMetadataMetricMetadata)).describe('The metadata entries, keyed by metric name.'),
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`. On Elasticsearch 9.7.0 and later, `esql.query.metrics_info_max_time_range` set below 24 hours also adds `metric metadata is limited to the most recent [1d] of the time range`. The bracketed value is the limit in effect.').optional()
}).meta({ id: 'PrometheusMetadataResponse' })
export type PrometheusMetadataResponse = z.infer<typeof PrometheusMetadataResponse>
