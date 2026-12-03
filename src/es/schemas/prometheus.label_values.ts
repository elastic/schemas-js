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
  name: z.string().describe('The name of the label.').meta({ found_in: 'path' }),
  index: z.lazy(() => IndexName).describe('An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`. If you omit it, the default expression `metrics-*` is used. Only indices with `index.mode: time_series` are considered. An alias is accepted and index privileges are checked against that alias name.').optional().meta({ found_in: 'path' }),
  match: z.array(z.string()).describe('Repeated series selectors, for example `up{job="prometheus"}`. If you omit all of them, every series in the time range is considered.').optional().meta({ found_in: 'query' }),
  start: z.string().describe('The start of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to 24 hours before `end`.').optional().meta({ found_in: 'query' }),
  end: z.string().describe('The end of the time range, as an RFC 3339 timestamp or Unix time in seconds. Defaults to the current time.').optional().meta({ found_in: 'query' }),
  limit: z.lazy(() => integer).describe('The maximum number of label values to return. `0` means no limit from the request. The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.').optional().meta({ found_in: 'query' })
}).meta({ id: 'PrometheusLabelValuesRequest' })
export type PrometheusLabelValuesRequest = z.infer<typeof PrometheusLabelValuesRequest>

export const PrometheusLabelValuesResponse = z.object({
  status: z.string().describe('The status of the request: `success`.'),
  data: z.array(z.string()).describe('The sorted label values.'),
  warnings: z.array(z.string()).describe('Warnings, such as a notice that the results were truncated because of `limit`.').optional()
}).meta({ id: 'PrometheusLabelValuesResponse' })
export type PrometheusLabelValuesResponse = z.infer<typeof PrometheusLabelValuesResponse>
