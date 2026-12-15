/*
 * Copyright Elasticsearch B.V. and contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* eslint-disable @typescript-eslint/no-redeclare */
import { z } from 'zod'

import { DateTime, Duration, integer } from './_types.js'
import { DataRecoveryBackup } from './data_recovery.js'

/**
 * Get backups.
 *
 * Get backups from the platform-managed data recovery repository.
 * This API is intended for internal operator use.
 * Backups are returned in descending order by end time. Repository,
 * snapshot, and policy identifiers are not exposed.
 */
export const DataRecoveryGetBackupsRequest = z.object({
  end_time_before: z.lazy(() => DateTime).describe('Return only backups whose end time is earlier than this value. The boundary is exclusive and can be set to the last backup\'s end time to retrieve the next page.').optional().meta({ found_in: 'query' }),
  master_timeout: z.lazy(() => Duration).describe('The period to wait for the master node. If the master node is not available before the timeout expires, the request fails and returns an error. To indicate that the request should never timeout, set it to `-1`.').optional().meta({ found_in: 'query' }),
  size: z.lazy(() => integer).describe('The maximum number of backups to return. The value must be between 1 and 1000.').optional().meta({ found_in: 'query' }),
  start_time_before: z.lazy(() => DateTime).describe('Return only backups whose start time is earlier than this value. The boundary is exclusive.').optional().meta({ found_in: 'query' })
}).meta({ id: 'DataRecoveryGetBackupsRequest' })
export type DataRecoveryGetBackupsRequest = z.infer<typeof DataRecoveryGetBackupsRequest>

export const DataRecoveryGetBackupsResponse = z.object({
  backups: z.array(z.lazy(() => DataRecoveryBackup)).describe('Backups in descending order by end time.')
}).meta({ id: 'DataRecoveryGetBackupsResponse' })
export type DataRecoveryGetBackupsResponse = z.infer<typeof DataRecoveryGetBackupsResponse>
