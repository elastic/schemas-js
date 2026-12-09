/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { IndexName, integer } from './_types.js'

/**
 * Get Prometheus label values.
 *
 * Get the sorted deduplicated values of one label on the matching time series.
 * Label names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.
 * An unknown label returns an empty list.
 * The endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.
 */
export const PrometheusLabelValuesRequest = z.object({
  name: z.string().describe('The name of the label. On Serverless and on Elasticsearch 9.7.0 and later, a one-day read limit applies when this path part is `__name__`. Values of any other label use the requested range.').meta({ found_in: 'path' }),
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  match: z.array(z.string()).describe('Repeated series selectors, for example `up{job="prometheus"}`. If you omit all of them, every series in the time range is considered.').optional().meta({ found_in: 'query' }),
  start: z.string().describe('The start of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to 24 hours before `end`. On Serverless and on Elasticsearch 9.7.0 and later, when `name` is `__name__`, this value is the lower bound of the range. If it is at most one day before `end`, the endpoint reads from this value. If it is earlier than that, the endpoint instead reads from one day before `end`, and the response includes a warning. The default of 24 hours before `end` is within that limit, so it is read in full. Values of any other label use the requested range. On Elasticsearch 9.7.0 and later, `esql.query.metrics_info_max_time_range` changes how far before `end` this value is honored. To remove the limit, use a setting value of `-1`. `esql.query.metrics_info_max_time_range` is not available on Serverless.').optional().meta({ found_in: 'query' }),
  end: z.string().describe('The end of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to the current time. On Serverless and on Elasticsearch 9.7.0 and later, when `name` is `__name__`, this value is the upper bound of the range. The one-day limit is counted back from this value: the endpoint reads the most recent day that ends at `end`, or from `start` if `start` is later than one day before `end`. The limit does not move `end`. If this value is in the future, the limit is counted back from the current time instead. Values of any other label use the requested range. On Elasticsearch 9.7.0 and later, `esql.query.metrics_info_max_time_range` changes how far back from this value is read. To remove the limit, use a setting value of `-1`. `esql.query.metrics_info_max_time_range` is not available on Serverless.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of label values to return. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusLabelValuesRequest' })
export type PrometheusLabelValuesRequest = z.infer<typeof PrometheusLabelValuesRequest>

export const PrometheusLabelValuesResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.array(z.string()).describe('The sorted label values.'),
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`. On Serverless and on Elasticsearch 9.7.0 and later, when `name` is `__name__` and the range is wider than the time-range limit, the response also adds `label values are limited to the most recent [1d] of the time range`. The bracketed value is the limit in effect, `[1d]` by default.').optional()
}).meta({ id: 'PrometheusLabelValuesResponse' })
export type PrometheusLabelValuesResponse = z.infer<typeof PrometheusLabelValuesResponse>
