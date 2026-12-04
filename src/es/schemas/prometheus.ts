/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

export const PrometheusErrorType = z.enum(['bad_data', 'timeout', 'execution']).meta({ id: 'PrometheusErrorType' })
export type PrometheusErrorType = z.infer<typeof PrometheusErrorType>

/** The Prometheus error body written by a handler or listener that calls `PrometheusErrorResponse.send`. */
export const PrometheusErrorBody = z.object({
  status: z.literal('error').describe('The status of the request: `error`.'),
  errorType: PrometheusErrorType.describe('The Prometheus error type, from the HTTP status: `400` is `bad_data`; `503`, `408`, and `504` are `timeout`; every other status is `execution`.'),
  error: z.string().describe('The error message.')
}).meta({ id: 'PrometheusErrorBody' })
export type PrometheusErrorBody = z.infer<typeof PrometheusErrorBody>

export const PrometheusQueryResult = z.object({
  resultType: z.string().describe('The type of the result: `vector` for an instant query, `matrix` for a range query.'),
  result: z.array(z.any()).describe('The result series. Sample values are JSON strings, including `NaN`, `+Inf` and `-Inf`.')
}).meta({ id: 'PrometheusQueryResult' })
export type PrometheusQueryResult = z.infer<typeof PrometheusQueryResult>
