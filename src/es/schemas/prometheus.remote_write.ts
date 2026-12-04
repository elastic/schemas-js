/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

/** A Prometheus remote write 1.0 `WriteRequest` protobuf message, usually snappy-compressed. */
export const PrometheusRemoteWritePrometheusWriteMessage = z.instanceof(ArrayBuffer).meta({ id: 'PrometheusRemoteWritePrometheusWriteMessage' })
export type PrometheusRemoteWritePrometheusWriteMessage = z.infer<typeof PrometheusRemoteWritePrometheusWriteMessage>

/**
 * Ingest Prometheus remote write data.
 *
 * Index Prometheus time series into metrics data streams.
 * The request body is a Prometheus remote write 1.0 message: a protobuf `WriteRequest` sent with the content type `application/x-protobuf`, usually snappy-compressed (`Content-Encoding: snappy`).
 * A message that declares another `proto` parameter in its content type is rejected with `415 Unsupported Media Type`, so that Prometheus can fall back to remote write 1.0.
 * Samples go to the `metrics-{dataset}.prometheus-{namespace}` data stream.
 * In 9.6 and later, exemplars go to the `exemplars-{dataset}.prometheus-{namespace}` data stream.
 * The `data_stream_dataset` and `data_stream_namespace` labels of a time series override the dataset and namespace from the path.
 */
export const PrometheusRemoteWriteRequest = z.object({
  dataset: z.string().describe('The data stream dataset. The value is sanitized rather than rejected.').optional().meta({ found_in: 'path' }),
  namespace: z.string().describe('The data stream namespace. The value is sanitized rather than rejected.').optional().meta({ found_in: 'path' }),
  write_message: PrometheusRemoteWritePrometheusWriteMessage.meta({ found_in: 'body' })
}).meta({ id: 'PrometheusRemoteWriteRequest' })
export type PrometheusRemoteWriteRequest = z.infer<typeof PrometheusRemoteWriteRequest>

export const PrometheusRemoteWriteResponse = z.boolean().meta({ id: 'PrometheusRemoteWriteResponse' })
export type PrometheusRemoteWriteResponse = z.infer<typeof PrometheusRemoteWriteResponse>
