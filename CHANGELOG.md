# Changelog

## [0.17.1](https://github.com/elastic/schemas-js/compare/v0.17.0...v0.17.1) (2026-12-18)


### Bug Fixes

* **kibana:** omit space_id on x-space-isolated: false operations ([#169](https://github.com/elastic/schemas-js/issues/169)) ([045f4e7](https://github.com/elastic/schemas-js/commit/045f4e7b507d803296b6d4765e3f27aae0697487))

## [0.17.0](https://github.com/elastic/schemas-js/compare/v0.16.0...v0.17.0) (2026-12-17)


### Features

* **es:** add multi_bucket_impact field to ml.get_records anomaly records ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* **es:** add PaginatedSearchFailure type with index, node, shard, reason, and status fields to _types, used in place of ShardFailure in BulkByPaginatedSearchFailure ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* **es:** add param_any_value field to esql query settings ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* **kibana:** add optional runtime_mappings field to security set_alert_assignees by-query request ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* **kibana:** add optional schedule field to kibana SLOGlobalSettingsResponse sliIndexRounding ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* **kibana:** add support for a space_id parameter to Kibana APIs that run within a space ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))
* support x-found-in: space in buildRequest ([#166](https://github.com/elastic/schemas-js/issues/166)) ([d948133](https://github.com/elastic/schemas-js/commit/d948133b751d2471129ccc7420eb77a8c516bd5f))


### Bug Fixes

* **es:** clarify descriptions for indices.put_mapping dense_vector similarity defaults, enrich.put_policy field descriptions, and ml.reset_job preconditions ([4a6c41f](https://github.com/elastic/schemas-js/commit/4a6c41fb2ab1a74b90be692b630adef5a0e77fb5))

## [0.16.0](https://github.com/elastic/schemas-js/compare/v0.15.0...v0.16.0) (2026-12-15)


### Features

* **es:** drop must\_exist from indices.update\_aliases add and remove-index actions ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **es:** export SearchHighlightFields as a standalone schema ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **es:** narrow data stream retention fields to duration strings ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **es:** rename analysis definition types used in index settings ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **es:** rename data recovery recovery points to backups ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** add configuration field to change-point-grid dashboard panels ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** add gap auto-fill scheduler APIs ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** add installed\_space\_ids to install-kibana-assets response and more visMetric icons ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** add optional occurred\_at field and make user\_id optional on context engine APIs ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** add SLO index rounding settings ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** allow assigning alerts by query ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** support ES\|QL conditions in as-code filters ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* mark operations whose response carries a usable credential with x-response-credentials ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))


### Bug Fixes

* **es:** add missing description to query rule priority field ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **es:** correct read-only classification for several search-state APIs ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))
* **kibana:** correct destructive classification for several APIs ([e7ab092](https://github.com/elastic/schemas-js/commit/e7ab092242a5704a32f270b12e9a7d26b436da04))

## [0.15.0](https://github.com/elastic/schemas-js/compare/v0.14.0...v0.15.0) (2026-12-15)


### Features

* add cloud connect schemas ([#157](https://github.com/elastic/schemas-js/issues/157)) ([731bb86](https://github.com/elastic/schemas-js/commit/731bb86328522c9d801911f7392a58bd12954b69))


### Bug Fixes

* **kibana:** add inputs for $ref params and array bodies on 12 endpoints ([#156](https://github.com/elastic/schemas-js/issues/156)) ([3b634e6](https://github.com/elastic/schemas-js/commit/3b634e6e76db88eac93cdb7d525084e63c63a2a8))

## [0.14.0](https://github.com/elastic/schemas-js/compare/v0.13.0...v0.14.0) (2026-12-07)


### Features

* add autoops schemas ([#152](https://github.com/elastic/schemas-js/issues/152)) ([bae94d4](https://github.com/elastic/schemas-js/commit/bae94d46817305f1e2bbc99e9bc638f1ff552490))
* **es:** accept a single string, not just an array, for the common_grams filter's common_words and the elision filter's articles ([c7bdce4](https://github.com/elastic/schemas-js/commit/c7bdce409881a6a14c1eb3271adb5fc334e52378))
* **es:** add case-insensitive stopwords_case option, a new ukrainian analyzer, and Kuromoji user-dictionary options to analysis schemas ([c7bdce4](https://github.com/elastic/schemas-js/commit/c7bdce409881a6a14c1eb3271adb5fc334e52378))
* **kibana:** add an optional debug object (breakpoints, enabled) to workflow test requests ([c7bdce4](https://github.com/elastic/schemas-js/commit/c7bdce409881a6a14c1eb3271adb5fc334e52378))
* **kibana:** add dedicated "pinned" control schemas for dashboard options-list and range-slider controls, used by the dashboard controls group config ([c7bdce4](https://github.com/elastic/schemas-js/commit/c7bdce409881a6a14c1eb3271adb5fc334e52378))


### Bug Fixes

* **es:** clarify that the Prometheus query exemplars index parameter also scopes matching exemplars-* data streams ([c7bdce4](https://github.com/elastic/schemas-js/commit/c7bdce409881a6a14c1eb3271adb5fc334e52378))

## [0.13.0](https://github.com/elastic/schemas-js/compare/v0.12.0...v0.13.0) (2026-12-04)


### Features

* **cloud:** add migrate_deployment_byok API for migrating a deployment to customer-managed encryption keys ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **es:** add exemplars, unmapped_fields, wildcards_match_views, and wildcards_match_datasets to esql.query request settings, and report esql query usage statistics (XpackUsageEsql) in xpack.usage ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **es:** expand the existing Prometheus namespace with query APIs, including `prometheus.query`, `prometheus.query_range`, and `prometheus.query_exemplars` ([#143](https://github.com/elastic/schemas-js/pull/143), [31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add `auth` (`auth.type` accepts `auth_header`, `custom_header`, or `azure`) and `secrets.auth` to Fleet OTLP output requests, and add `acknowledge_agent_version_incompatibility` to Fleet package policy create/update/upgrade requests ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add reason.template to alerting-v2 rule create/update/bulk-create/patch requests, and enabled/id to alerting-v2 action policy and rule requests ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add Vega visualization API (get, create, update, delete), model-management feature settings API, and context-engine memory API (remember, forget, save-event) ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** expose `package_agent_version_condition` on created Fleet package policies and in upgrade dry-run diffs, and `agent_version_block` in upgrade dry-run responses; add shared-integration overdelivery warnings to Osquery pack create/update responses and origin verification to Osquery live query details and unified history ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))


### Bug Fixes

* **es:** add minimum_lifecycle_enabled to indices.explain_data_lifecycle response ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **es:** clarify the `inference.put_openai` `service_settings.url` description; in the `inference.chat_completion` and `inference.chat_completion_streaming` request schemas, rename the body-root property from `chatcompletion_request` to `chat_completion` without changing the HTTP request body ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **es:** expose rename_strategy on a completed data_recovery.get_recovery entry ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **es:** query_dsl.more_like_this stop_words now accepts an arbitrary string array instead of only predefined language lists ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add entitySources to update_watchlist request and share DateRange type between create/update watchlist ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add origin_proof to receive_provisioning_callback request ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** add user_id to context-engine ai-index query request, and spaces to data-views-v2 create/update requests ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** make fleet output kafka kerberos username required instead of optional ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** remove unsupported draft field from streams ingest/fork requests, and drop the unused streams query upsert request type ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **kibana:** rename SLO operation request types to drop the internal _op suffix (e.g. CreateSloOpRequest to CreateSloRequest) ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))
* **serverless:** allow null values for several optional fields on elasticsearch/security/vectordb/observability project patch requests and responses, and add min_search_vcu to elasticsearch project search_lake settings ([31a8c61](https://github.com/elastic/schemas-js/commit/31a8c616786f3e6e7272ee08e7cf916e536ea284))

## [0.12.0](https://github.com/elastic/schemas-js/compare/v0.11.0...v0.12.0) (2026-11-17)


### Features

* **es:** add _global.knn_eval and inference.decision APIs - [#139](https://github.com/elastic/schemas-js/issues/139)⁠ ([#139](https://github.com/elastic/schemas-js/issues/139)) ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add dense/sparse vector auto-calibration stats to indices.segments, indices.stats, and cluster.stats, plus segment sort/merge metadata and a vector\_formats option ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add dense\_vector query to Query DSL, and accept base64-encoded strings for dense vector query\_vector fields in knn\_search and Query DSL ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add doc\_values\_skipper stat to indices.field\_usage\_stats ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add dynamic_template_params, require_data_stream, list_executed_pipelines, and op_type params to bulk write operations, and if_seq_no/if_primary_term to bulk update actions ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add endpoint metadata (model identity, regions, capabilities, release status) to inference endpoint info responses ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add exclude_vectors source filter option, a none highlighter order value, and kNN profile into_bit_set/into_bit_set_count fields to search ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add expand_wildcards param to ilm.explain_lifecycle and registry_installed/include_managed_fields params to indices.get_index_template ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add fielddata, time\_series\_dimension, similarity, and subobjects properties to dynamic mapping fields ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add html content type and output\_format/parameters task settings to inference.document\_extraction ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add index_terms param to integer/long mapping number properties, and require exactly one of dense_vector/sparse_vector on semantic text index options and type: 'passthrough' on passthrough mapping properties ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add index-mode and vectordb\_columnar usage stats to xpack.usage ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add IndicesIndexRoutingAllocationRequire field to indices.put_settings and nodes.info routing allocation schema ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **es:** add inference.chat_completion_streaming API for streaming responses; rename inference.non_streaming_chat_completion to inference.chat_completion ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add initial\_delay param to transform.start\_transform and make transform.update\_transform's response description optional ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add memory usage fields (peak_inference_process_memory_rss_bytes, runtime_native_memory_bytes, peak_runtime_native_memory_bytes) to ml.get_trained_models_stats ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add prometheus.status_buildinfo API ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add query_dsl.bitmap_terms query and aggregations.roaring_bitmap aggregation ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** add recover\_failure\_document and normalize\_for\_stream ingest processors ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add restore\_over\_existing param to snapshot.restore ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add runtime\_mappings param to delete\_by\_query ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add structured global privilege types to security.get\_role and security.get\_user\_privileges, and api\_key/token details to security.get\_token's authenticated user ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add templates param to rank\_eval for reusable query templates ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** add wait_for_checkpoints_timeout param to fleet.search ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** allow esql.get\_view to accept multiple comma-separated view names ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** allow global.rank_eval request query to be a bare query DSL object in addition to the wrapped request/size form ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **es:** remove the unsupported search_after_started_at param from data_recovery.list_recoveries in favor of search_after_recovery_id, and clarify pagination documentation ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** remove unsupported routing, version, and version_type params from query_dsl.more_like_this_query, and narrow routing params on bulk, mget, msearch, mtermvectors, and termvectors operations from string-or-array to a single string ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** rename health\_report's project\_encryption\_key indicator to cluster\_state\_encryption ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** require date_histogram grouping on rollup jobs and make watcher schedule timezone optional ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **es:** require name on security.create\_api\_key and clarify its validation rules ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** require previously-optional request body on bulk, create, index, msearch, msearch_template, monitoring.bulk, fleet.msearch, autoscaling.put_autoscaling_policy, indices.downsample, indices.migrate_reindex, indices.put_data_stream_mappings, indices.put_data_stream_settings, indices.put_settings, inference.chat_completion_unified, inference.embedding, inference.non_streaming_chat_completion, inference.put, inference.update, ingest.put_ip_location_database, logstash.put_pipeline, ml.post_data, ml.validate_detector, profiling.flamegraph, profiling.stacktraces, profiling.topn_functions, project.create_many_routing, project.create_routing, search_application.post_behavioral_analytics_event, search_application.put, security.put_privileges, snapshot.create_repository, and text_structure.find_structure ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **es:** restructure inference chat message content into a discriminated union and add InferenceCacheControl for prompt-caching support ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** unify alias response bodies across indices.put\_alias, indices.delete\_alias, and indices.update\_aliases, adding errors/action\_results reporting ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add acknowledge\_breaking\_changes param to fleet package install/upgrade APIs ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add an optional id field to alerting rule creation requests ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** add change\_point\_grid dashboard panel type ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add fleet cloud onboarding deployments list endpoint and new serviceConfigs, packageNames, serviceNames, updatedAt, updatedBy fields on existing onboarding deployment schemas ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **kibana:** add onboarding\_deployment\_id to package policy responses ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add pending\_restart and unenrolled\_reason fields to fleet agent responses, and a force param to agent restart and get-file APIs ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add progress bar column styling (solid, gradient, single fill modes) to Lens datatable and ESQL datatable/metric visualization schemas ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** add receive\_provisioning\_callback and post\_security\_entity\_store\_update\_api\_key APIs ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** add reserve_diskspace option to fleet agent download sources and agent policies ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** add scripted_fields support to the data view spec returned by the get/post/put data views APIs ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** allow array values for the fleet cloud onboarding policySettings field ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** allow multiple file paths via a new paths param in the endpoint get_file_action request, making path optional ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** consolidate SLO response schemas into shared SLODefinition, SLOWithSummaryResponse, and SLOSnapshotResponse types, preserving unknown keys on summary/health/error-budget objects ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** remove the schedule_risk_engine_now API ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** remove the undocumented memory_enabled field from context-engine AI index responses ([5bca657](https://github.com/elastic/schemas-js/commit/5bca6570b330c01e231b4aa7b619d771d0801e58))
* **kibana:** rename fleet-cloud-onboarding-deployments APIs' namespace to fleet-cloud-onboarding-instances and add dedicatedNamespaceTemplates, namespace, and policySettings fields ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** rename Security_Osquery_API_* optional field types to explicit *OrUndefined variants and rename Security_Endpoint_Exceptions_API_ExceptionListItem export to EndpointListItem ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **serverless:** add optional annotations field to elasticsearch, observability, security, and vector_db project metadata schemas ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))


### Bug Fixes

* **es:** correct nodes.hot\_threads sort param type to reflect its actual cpu/total values ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** document that routing params are ignored when index.slice.enabled is true across create, mget, exists, mtermvectors, fleet.search, open\_point\_in\_time, and search\_template ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** remove the unsupported nested collapse field from search's SearchFieldCollapse ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **es:** widen indices.ts max\_result\_window and indices storage type to accept stringified/optional values ([7267232](https://github.com/elastic/schemas-js/commit/7267232fee1dbe9d7db6dcbb5ffece6626096844))
* **kibana:** rename detection rule id type from Security_Detections_API_UUID to Security_Detections_API_RuleObjectId across rule create/read/update/patch/delete/find/bulk-action schemas ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))
* **registry:** select x-urls path matching supplied path params ([#141](https://github.com/elastic/schemas-js/issues/141)) ([44cca9e](https://github.com/elastic/schemas-js/commit/44cca9e3030ae141045868df1924990ac4b2e138))
* **serverless:** make metadata.tags optional on elasticsearch, observability, security, and vector_db project create requests ([e310775](https://github.com/elastic/schemas-js/commit/e3107754de8d0690c4a878ae1383951b19720cb1))

## [0.11.0](https://github.com/elastic/schemas-js/compare/v0.10.0...v0.11.0) (2026-10-29)


### Features

* **es:** add `data_recovery.get_recovery_sources` and `data_recovery.get_rpo_series` APIs ([#117](https://github.com/elastic/schemas-js/issues/117)) ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **es:** add `data_recovery.get_recovery`, `data_recovery.list_recoveries`, `data_recovery.start_recovery` and `security.query_service_accounts` APIs ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **es:** add `inference.document_extraction` API ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **es:** add `rescore` profiles to `search` shard profiles and `debug` to query profiles ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **es:** add `validate` parameter to `esql.put_view` and `reserved` to `esql.get_view` response ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **es:** add action summaries and per-action results to `indices.update_aliases` response ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **es:** add passthrough and non_passthrough_indices to field_caps response ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **kibana:** add `approvals` to agent builder agents, `errors` to alerting v2 rules bulk get, and `rules_summary` to `import_rules` response ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add `delete-parameter` and `delete-synthetic-monitor` responses and new fields to synthetic monitor and parameter schemas ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add `oauth2` and `kerberos` auth to Fleet outputs and make Fleet output secrets nullable ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add `post-actions-events-connector-type-id-connector-id` (ingest connector event) API ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add data views v2 APIs (`get`, `post`, `put`, `delete`) ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add default-space case attachment APIs (`create`, `find`, `get`, `replace`, `delete`) ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add Discover sessions APIs (`create`, `get`, `search`, `upsert`, `delete`) ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** add get-alerting-v2-action-policies (list action policies) API ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **kibana:** add new optional fields to cases configuration, context engine AI index, Fleet agents setup, entity store, and synthetics private location APIs ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **kibana:** rename alerting v2 alert action exports from *_episode(s)_* to *_alert(s)_*, and replace action policy group_by/grouping_mode with a grouping discriminated union ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **serverless:** add `list_ignore_filters` and `get_ignore_filter` APIs and new fields to project create/patch requests ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))


### Bug Fixes

* **es:** share the `data_recovery` recovery point and source type schemas and correct the `master_timeout` description ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** correct alerting v2 rule, action policy, and execution history schemas for accuracy ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* **kibana:** keep `tags`, `title`, `status`, `assignees` and other payloads in case activity user actions instead of parsing them to `{}` ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** keep unknown keys on endpoint management runscript `parameters`, connector `config`/`secrets`, and Fleet output union members ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** keep unknown keys on Fleet package policy update bodies, including `enabled` and `cloud_connector_id` ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** rename alerting v2 action policy execution history `policies`/`rules` counts to `policy_count`/`rule_count` ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** send the event payload of the connector events ingest API as the request body ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** use a shared `createMonitorRequest` schema for synthetic monitors bulk create ([4889602](https://github.com/elastic/schemas-js/commit/488960219a2693f783032072ff4339def460d1bb))
* **kibana:** use input schemas for osquery pack create/update request bodies ([7dd0e1c](https://github.com/elastic/schemas-js/commit/7dd0e1c1a8322da713dc6f482996de02b66cece5))
* send body prop marked as x-body-root as the whole body ([#126](https://github.com/elastic/schemas-js/issues/126)) ([381f503](https://github.com/elastic/schemas-js/commit/381f503e77c5126834f46633a3770e134fb37b62))

## [0.10.0](https://github.com/elastic/schemas-js/compare/v0.9.1...v0.10.0) (2026-10-05)


### Features

* **cloud:** add better API description metadata ([#111](https://github.com/elastic/schemas-js/issues/111)) ([dc3ea54](https://github.com/elastic/schemas-js/commit/dc3ea546ffe825be90b387cde9db2b16af9f3251))
* enhance API manifests with destructive and read-only flags ([#110](https://github.com/elastic/schemas-js/issues/110)) ([1821d6c](https://github.com/elastic/schemas-js/commit/1821d6cb9d22e93b6ac09b9ea2ba7d52c50e59d4))
* **kibana:** add better API description metadata ([#111](https://github.com/elastic/schemas-js/issues/111)) ([dc3ea54](https://github.com/elastic/schemas-js/commit/dc3ea546ffe825be90b387cde9db2b16af9f3251))
* **kibana:** improve accuracy and completeness of availability metadata ([#108](https://github.com/elastic/schemas-js/issues/108)) ([94007e8](https://github.com/elastic/schemas-js/commit/94007e83e54ecfdd27bd35cac715eb24f2eaf26b))


### Bug Fixes

* **kibana:** correct the names of several APIs ([#111](https://github.com/elastic/schemas-js/issues/111)) ([dc3ea54](https://github.com/elastic/schemas-js/commit/dc3ea546ffe825be90b387cde9db2b16af9f3251))
* several API definitions improved for accuracy ([#111](https://github.com/elastic/schemas-js/issues/111)) ([dc3ea54](https://github.com/elastic/schemas-js/commit/dc3ea546ffe825be90b387cde9db2b16af9f3251))

## [0.9.1](https://github.com/elastic/schemas-js/compare/v0.9.0...v0.9.1) (2026-09-30)


### Bug Fixes

* add availability to ES tools manifest ([#104](https://github.com/elastic/schemas-js/issues/104)) ([a040462](https://github.com/elastic/schemas-js/commit/a040462b0441481a5515b2d5ecf39eb841d00136))

## [0.9.0](https://github.com/elastic/schemas-js/compare/v0.8.1...v0.9.0) (2026-09-29)


### Features

* add pure-JSON manifests to JSON schema output ([#101](https://github.com/elastic/schemas-js/issues/101)) ([5322c23](https://github.com/elastic/schemas-js/commit/5322c239c4d7492a8393e208ce4b2eaea7e43446))

## [0.8.1](https://github.com/elastic/schemas-js/compare/v0.8.0...v0.8.1) (2026-09-29)


### Bug Fixes

* include all stack + serverless properties in ES schemas ([#99](https://github.com/elastic/schemas-js/issues/99)) ([825e07d](https://github.com/elastic/schemas-js/commit/825e07df45e4e246041f3314961566b74bf7afe4))

## [0.8.0](https://github.com/elastic/schemas-js/compare/v0.7.4...v0.8.0) (2026-09-18)


### Features

* add readOnly flag to tool definitions and JSON schemas ([#95](https://github.com/elastic/schemas-js/issues/95)) ([eada102](https://github.com/elastic/schemas-js/commit/eada102b7639f32fb5162409b69174d5f0f960a5))

## [0.7.4](https://github.com/elastic/schemas-js/compare/v0.7.3...v0.7.4) (2026-09-17)


### Bug Fixes

* type Kibana dashboards and visualizations from the external spec ([#93](https://github.com/elastic/schemas-js/issues/93)) ([8eae2a2](https://github.com/elastic/schemas-js/commit/8eae2a2e222556db9d71742d77ce48f9c155d406)), closes [#78](https://github.com/elastic/schemas-js/issues/78)

## [0.7.3](https://github.com/elastic/schemas-js/compare/v0.7.2...v0.7.3) (2026-09-08)


### Bug Fixes

* send PUT for risk engine configure ([#90](https://github.com/elastic/schemas-js/issues/90)) ([46a0905](https://github.com/elastic/schemas-js/commit/46a0905fb66680928c545c489381c6ed098257c4))

## [0.7.2](https://github.com/elastic/schemas-js/compare/v0.7.1...v0.7.2) (2026-09-02)


### Bug Fixes

* add missing organization_id param to Kibana APIs ([#88](https://github.com/elastic/schemas-js/issues/88)) ([98e2934](https://github.com/elastic/schemas-js/commit/98e2934e14a1ff3dc8559f8eba858b12f824c312))
* fix Kibana cases API naming ([#86](https://github.com/elastic/schemas-js/issues/86)) ([c3ede2a](https://github.com/elastic/schemas-js/commit/c3ede2acaaf899624182cc9c2b8b39deac4d910a))

## [0.7.1](https://github.com/elastic/schemas-js/compare/v0.7.0...v0.7.1) (2026-08-28)


### Bug Fixes

* regenerate API schemas ([#81](https://github.com/elastic/schemas-js/issues/81)) ([1e8e4c2](https://github.com/elastic/schemas-js/commit/1e8e4c229cdb1c80dde592c7f7172e63f9f5fc86))

## [0.7.0](https://github.com/elastic/schemas-js/compare/v0.6.2...v0.7.0) (2026-08-21)


### Features

* generate json schema filename manifests ([#74](https://github.com/elastic/schemas-js/issues/74)) ([6ce02bc](https://github.com/elastic/schemas-js/commit/6ce02bc72e6419b2a28365eacc8dc62ce9c837a5))
* **zod:** type deduplication ([#75](https://github.com/elastic/schemas-js/issues/75)) ([edd30e2](https://github.com/elastic/schemas-js/commit/edd30e2f02113eaabb7203cef360ea7017723c28))


### Bug Fixes

* correct misnamed Kibana API ([#69](https://github.com/elastic/schemas-js/issues/69)) ([4a61cb2](https://github.com/elastic/schemas-js/commit/4a61cb2bad9039bdf0cdb7e7f2230208aa372bf7))
* update Kibana API definitions to use a fresher source spec ([#73](https://github.com/elastic/schemas-js/issues/73)) ([72433aa](https://github.com/elastic/schemas-js/commit/72433aad4459957ea7c70f0e3a037a9b428e6981))

## [0.6.2](https://github.com/elastic/schemas-js/compare/v0.6.1...v0.6.2) (2026-08-11)


### Bug Fixes

* update schemas from latest spec changes ([#65](https://github.com/elastic/schemas-js/issues/65)) ([bf7a070](https://github.com/elastic/schemas-js/commit/bf7a0707e2640f70bc21e374ae122b3bfa439b1b))

## [0.6.1](https://github.com/elastic/schemas-js/compare/v0.6.0...v0.6.1) (2026-08-10)


### Bug Fixes

* **json-schema:** clean up file renames, drop redirect suffixes ([#62](https://github.com/elastic/schemas-js/issues/62)) ([b55bea6](https://github.com/elastic/schemas-js/commit/b55bea6e851d2b7686fafd40b9f8e2e1bf319eb4))

## [0.6.0](https://github.com/elastic/schemas-js/compare/v0.5.1...v0.6.0) (2026-08-07)


### Features

* regenerate schemas with wire names, behavior semantics, and multi-value formats ([#60](https://github.com/elastic/schemas-js/issues/60)) ([ba1d572](https://github.com/elastic/schemas-js/commit/ba1d5724cc4a98e376a0a6b709ff1730ad79eb4f))

## [0.5.1](https://github.com/elastic/schemas-js/compare/v0.5.0...v0.5.1) (2026-08-05)


### Bug Fixes

* updated JSON schemas ([#58](https://github.com/elastic/schemas-js/issues/58)) ([92252da](https://github.com/elastic/schemas-js/commit/92252da3badc98e4f9da71778ff1a9cfd8c6249b))

## [0.5.0](https://github.com/elastic/schemas-js/compare/v0.4.5...v0.5.0) (2026-08-03)


### Features

* split Kibana tools into one file per API, flatten nested oneOf/anyOf unions ([#54](https://github.com/elastic/schemas-js/issues/54)) ([791238a](https://github.com/elastic/schemas-js/commit/791238af9ae6b1b778f06567297a147ce8bdd954))

## [0.4.5](https://github.com/elastic/schemas-js/compare/v0.4.4...v0.4.5) (2026-07-31)


### Bug Fixes

* ensure JSON schemas handle ValueBody specs appropriately ([#51](https://github.com/elastic/schemas-js/issues/51)) ([bb294ee](https://github.com/elastic/schemas-js/commit/bb294ee36b356d298242b8075c65226edb457e4e))

## [0.4.4](https://github.com/elastic/schemas-js/compare/v0.4.3...v0.4.4) (2026-07-30)


### Bug Fixes

* add destructive field to ApiRegistryDefinition ([#48](https://github.com/elastic/schemas-js/issues/48)) ([305fdc5](https://github.com/elastic/schemas-js/commit/305fdc5b7d2f2bf82696ef9d32053ed249c4de28))
* ensure ES JSON schemas use x-found-in properly with path params ([#50](https://github.com/elastic/schemas-js/issues/50)) ([8533df4](https://github.com/elastic/schemas-js/commit/8533df44c60bf16a50ad8d0ff777383df3ee9b35))

## [0.4.3](https://github.com/elastic/schemas-js/compare/v0.4.2...v0.4.3) (2026-07-29)


### Bug Fixes

* use import attributes for JSON files ([#45](https://github.com/elastic/schemas-js/issues/45)) ([f2c268a](https://github.com/elastic/schemas-js/commit/f2c268a7b5dfb5f5a16ec46dabe5a601f50273de))

## [0.4.2](https://github.com/elastic/schemas-js/compare/v0.4.1-alpha.1...v0.4.2) (2026-07-28)


### Bug Fixes

* add serverless control plane APIs ([#39](https://github.com/elastic/schemas-js/issues/39)) ([e263d08](https://github.com/elastic/schemas-js/commit/e263d08f0b1c8097a3eb534a542645579755e5b5))
* adjust CI to validate PRs more effectively, drop alpha/beta labels from npm temporarily ([#36](https://github.com/elastic/schemas-js/issues/36)) ([9622b21](https://github.com/elastic/schemas-js/commit/9622b21fffc82e5651a56b8b69f73ecd8e8ebb76))

## [0.4.1-alpha.1](https://github.com/elastic/schemas-js/compare/v0.4.0-alpha.1...v0.4.1-alpha.1) (2026-07-28)


### Bug Fixes

* reuse static JSON schema files for tool API definitions ([#34](https://github.com/elastic/schemas-js/issues/34)) ([f97cd55](https://github.com/elastic/schemas-js/commit/f97cd55dbff0d4788996dd465d2889fe7b84d4fe))

## [0.4.0-alpha.1](https://github.com/elastic/schemas-js/compare/v0.3.1-alpha.1...v0.4.0-alpha.1) (2026-07-27)


### Features

* add destructive flag to all tool API definitions ([#33](https://github.com/elastic/schemas-js/issues/33)) ([3b6705e](https://github.com/elastic/schemas-js/commit/3b6705e0a4f0f9ed4ffd130909cc185eddebd8f8))


### Bug Fixes

* CommonJS build output ([#32](https://github.com/elastic/schemas-js/issues/32)) ([7660df4](https://github.com/elastic/schemas-js/commit/7660df453e3a9f0ba6fd381b704220138b825f25))
* correct package git metadata ([#29](https://github.com/elastic/schemas-js/issues/29)) ([8dafacf](https://github.com/elastic/schemas-js/commit/8dafacf439bdf5c57344c30f6fba92c59c03aa80))

## [0.3.1-alpha.1](https://github.com/elastic/schemas-js/compare/v0.3.0-alpha.1...v0.3.1-alpha.1) (2026-07-24)


### Bug Fixes

* build script misconfiguration ([#27](https://github.com/elastic/schemas-js/issues/27)) ([fac5fab](https://github.com/elastic/schemas-js/commit/fac5fabe1e1c7671bc6b90eff1d478b545864765))

## [0.3.0-alpha.1](https://github.com/elastic/schemas-js/compare/v0.2.0-alpha.1...v0.3.0-alpha.1) (2026-07-23)


### Features

* add tools for the Cloud API ([#23](https://github.com/elastic/schemas-js/issues/23)) ([84619d0](https://github.com/elastic/schemas-js/commit/84619d06a831023cecf2713684df0f841c647311))

## [0.2.0-alpha.1](https://github.com/elastic/schemas-js/compare/v0.1.0-alpha.1...v0.2.0-alpha.1) (2026-07-21)


### Features

* commonjs exports ([#19](https://github.com/elastic/schemas-js/issues/19)) ([0cc7893](https://github.com/elastic/schemas-js/commit/0cc789352c4447784a625b9f97628e4cd10a34ce))


### Bug Fixes

* add more deep exports ([#18](https://github.com/elastic/schemas-js/issues/18)) ([5895492](https://github.com/elastic/schemas-js/commit/589549298d79b7ef55c237b2fb92ba5c1ca5c04a))
* preserve types.ts files for tools exports ([#16](https://github.com/elastic/schemas-js/issues/16)) ([66d1a64](https://github.com/elastic/schemas-js/commit/66d1a6488ed19fbf693148a84f7e1324d030d380))

## [0.1.0-alpha.1](https://github.com/elastic/schemas-js/compare/schemas-v0.1.0-alpha.1...schemas-v0.1.0-alpha.1) (2026-07-21)


### Features

* add static JSON schema files to the package ([#5](https://github.com/elastic/schemas-js/issues/5)) ([2840e9d](https://github.com/elastic/schemas-js/commit/2840e9dd1e6a93669e679b321434a2c682e35028))
* Zod schemas and experimental tools ([ebb577d](https://github.com/elastic/schemas-js/commit/ebb577dfcc9550f7d7c24b8ef9ac8ef74143567a))


### Bug Fixes

* add sub-path so a single schema can be imported directly ([#3](https://github.com/elastic/schemas-js/issues/3)) ([62cfd6a](https://github.com/elastic/schemas-js/commit/62cfd6a2727fffa037b20e8cd5bcad6c2fbe2694))
* rename Es exports to Elasticsearch ([038c691](https://github.com/elastic/schemas-js/commit/038c6913c2c980e9bf32e84a75e625f62fd7fbf0))
* rename Es exports to Elasticsearch ([2ce452a](https://github.com/elastic/schemas-js/commit/2ce452acce84061fdb8ba139d561494c60834552))
* use correct format for ID lookup ([#12](https://github.com/elastic/schemas-js/issues/12)) ([be2b33c](https://github.com/elastic/schemas-js/commit/be2b33c2708d8049a76fd1819a6bd7b465429696))


### Miscellaneous Chores

* release 0.1.0-alpha.1 ([#8](https://github.com/elastic/schemas-js/issues/8)) ([b5641f0](https://github.com/elastic/schemas-js/commit/b5641f09f0d79eba0b2c996ba5cb1b3650aa0d27))
