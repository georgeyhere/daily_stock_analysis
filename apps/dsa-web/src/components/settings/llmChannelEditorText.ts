import type { UiLanguage } from '../../i18n/uiText';
import type { LLMApiSurface, LLMCapabilityCheck, LLMCapabilityCheckResult, SystemConfigFieldSchema } from '../../types/systemConfig';

export interface LlmChannelEditorLocale {
  apiSurfaceOptions: Array<{ value: LLMApiSurface; label: string }>;
  invalidApiSurfaceOption: (value: string) => string;
  runtimeCapabilityOptions: Array<{ value: LLMCapabilityCheck; label: string; hint: string }>;
  capabilityStatusLabels: Record<LLMCapabilityCheckResult['status'], string>;
  runtimeOnlyHermesSecretMessage: string;
  helpDocs: NonNullable<SystemConfigFieldSchema['docs']>;
  modelCountConfigured: (count: number) => string;
  modelCountEmpty: string;
  statusConnected: string;
  statusConnectionFailed: string;
  statusTesting: string;
  missingKeyBadge: string;
  removeChannelTooltip: string;
  channelNameLabel: string;
  protocolLabel: string;
  protocolPlaceholder: string;
  apiSurfaceLabel: string;
  apiSurfacePlaceholder: string;
  baseUrlLabel: string;
  baseUrlOfficialPlaceholder: string;
  configReferenceTitle: string;
  officialSourcesPrefix: string;
  capabilityReferenceDisclaimer: string;
  apiKeyLabel: string;
  apiKeyOllamaPlaceholder: string;
  apiKeyMultiPlaceholder: string;
  fetchModelsLoading: string;
  fetchModelsButton: string;
  discoveryDefaultHint: string;
  discoveredModelsLabel: string;
  manualModelsLabelWithDiscovery: string;
  manualModelsLabelDefault: string;
  manualModelsHintWithDiscovery: string;
  manualModelsHintDefault: string;
  extraManualModelsPrefix: string;
  listSeparator: string;
  testConnectionLoading: string;
  testConnectionButton: string;
  firstModelTestNote: (model: string) => string;
  capabilitySectionTitle: string;
  capabilityHelpTitle: string;
  capabilitySectionDesc: string;
  capabilityCheckLoading: string;
  capabilityCheckButton: string;
  currentConfigOption: (model: string) => string;
  stageLabels: Record<string, string>;
  defaultStageLabel: string;
  errorLabels: Record<string, string>;
  defaultErrorLabel: string;
  troubleshootingHints: Record<string, string>;
  formatErrorDiscoveryHint: string;
  formatErrorChatHint: string;
  emptyResponseDiscoveryHint: string;
  reasonHints: Record<string, string>;
  testModelHintPrefix: (model: string) => string;
  testScopeInfo: string;
  testModelActionHint: string;
  failureSummaryWithError: (prefix: string, summary: string, rawError: string) => string;
  failureSummary: (prefix: string, summary: string) => string;
  defaultFailureSummary: string;
  capabilitySummary: (passed: number, failed: number, skipped: number) => string;
  validationEmptyChannelName: string;
  validationMixedHermesRoute: string;
  validationNonCanonicalRouteAlias: string;
  validationInvalidPrimaryModel: string;
  validationInvalidAgentPrimaryModel: string;
  validationInvalidFallbackModel: string;
  validationInvalidVisionModel: string;
  saveSuccessAi: string;
  saveSuccessChannels: string;
  testLoadingText: string;
  testSuccessText: (resolvedModel?: string | null, latencyMs?: number | null) => string;
  testFailureFallback: string;
  discoveryLoadingText: string;
  discoverySuccessText: (count: number, latencyMs?: number | null) => string;
  discoveryFailureFallback: string;
  capabilityCheckingText: string;
  capabilityNoResultsText: string;
  capabilityFailureFallback: string;
  headerTitle: string;
  headerBadge: string;
  headerDesc: string;
  expandLabel: string;
  collapseLabel: string;
  quickAddTitle: string;
  quickAddDesc: string;
  channelCountBadge: (count: number) => string;
  addChannelButton: string;
  selectProviderPlaceholder: string;
  channelListTitle: string;
  enabledChannelsSummary: (enabled: number, total: number) => string;
  emptyChannelsTitle: string;
  emptyChannelsDesc: string;
  runtimeSectionTitle: string;
  runtimeSectionDesc: string;
  runtimeBadge: string;
  temperatureLabel: string;
  temperatureDesc: string;
  noAvailableModelsNotice: string;
  primaryModelLabel: string;
  primaryModelAutoOption: string;
  agentPrimaryModelLabel: string;
  agentPrimaryModelAutoOption: string;
  fallbackModelsLabel: string;
  fallbackModelsDesc: string;
  visionModelLabel: string;
  visionModelAutoOption: string;
  yamlActiveNotice: string;
  savingButton: string;
  saveAiConfigButton: string;
  saveChannelsButton: string;
  noUnsavedChanges: string;
  saveWarningsTitle: string;
}

const _llm_channel_editor_text_en: LlmChannelEditorLocale = {
  apiSurfaceOptions: [
    { value: 'chat_completions', label: 'Chat Completions (Default)' },
    { value: 'responses', label: 'Responses API' },
  ],
  invalidApiSurfaceOption: (value) => `Invalid config: ${value}`,
  runtimeCapabilityOptions: [
    { value: 'json', label: 'JSON', hint: 'Checks whether response_format JSON output works.' },
    { value: 'tools', label: 'Tools', hint: 'Checks whether function/tool calling works.' },
    { value: 'stream', label: 'Stream', hint: 'Checks whether streaming output returns valid chunks.' },
    { value: 'vision', label: 'Vision', hint: 'Checks whether the current model accepts image_url inputs.' },
  ],
  capabilityStatusLabels: {
    passed: 'Passed',
    failed: 'Failed',
    skipped: 'Skipped',
  },
  runtimeOnlyHermesSecretMessage: 'Runtime-injected Hermes keys are not echoed back. Re-enter the key or save it to .env to test from Settings.',
  helpDocs: [
    {
      label: 'LLM Configuration Guide',
      href: 'https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md',
    },
    {
      label: 'LLM Provider Reference',
      href: 'https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/llm-providers.md',
    },
  ],
  modelCountConfigured: (count) => `${count} ${count === 1 ? 'model' : 'models'} configured`,
  modelCountEmpty: 'No models configured',
  statusConnected: 'Connected',
  statusConnectionFailed: 'Connection failed',
  statusTesting: 'Testing',
  missingKeyBadge: 'Missing Key',
  removeChannelTooltip: 'Remove channel',
  channelNameLabel: 'Channel Name',
  protocolLabel: 'Protocol',
  protocolPlaceholder: 'Select protocol',
  apiSurfaceLabel: 'API Surface',
  apiSurfacePlaceholder: 'Select API Surface',
  baseUrlLabel: 'Base URL',
  baseUrlOfficialPlaceholder: 'Leave blank for official API',
  configReferenceTitle: 'Config Reference',
  officialSourcesPrefix: 'Official Sources: ',
  capabilityReferenceDisclaimer: 'Capability badges are for configuration reference only and do not guarantee runtime support.',
  apiKeyLabel: 'API Key',
  apiKeyOllamaPlaceholder: 'Leave blank for local Ollama',
  apiKeyMultiPlaceholder: 'Comma-separated for multiple keys',
  fetchModelsLoading: 'Fetching...',
  fetchModelsButton: 'Fetch Models',
  discoveryDefaultHint: 'OpenAI-compatible channels supporting `/models` can auto-fetch available models.',
  discoveredModelsLabel: 'Available Models (Multi-select)',
  manualModelsLabelWithDiscovery: 'Manual Models (comma-separated)',
  manualModelsLabelDefault: 'Models (comma-separated)',
  manualModelsHintWithDiscovery: 'Add any custom model IDs missing from the discovered list; values are saved as a comma-separated string.',
  manualModelsHintDefault: 'Enter model IDs manually if auto-discovery is unsupported or fails.',
  extraManualModelsPrefix: 'Additional manual models: ',
  listSeparator: ', ',
  testConnectionLoading: 'Testing...',
  testConnectionButton: 'Test Connection',
  firstModelTestNote: (model) => `Basic connectivity test uses the first model in the list: ${model}`,
  capabilitySectionTitle: 'Runtime Capability Checks (Optional)',
  capabilityHelpTitle: 'Runtime Capability Checks',
  capabilitySectionDesc: 'Sends live LLM requests only when triggered manually; multi-select checks may take 20-40s.',
  capabilityCheckLoading: 'Checking...',
  capabilityCheckButton: 'Check Capabilities',
  currentConfigOption: (model) => `${model} (current)`,
  stageLabels: {
    model_discovery: 'Model Discovery',
    chat_completion: 'Chat Completion',
    responses: 'Responses Call',
    response_parse: 'Response Parsing',
    capability_json: 'JSON Capability',
    capability_tools: 'Tools Capability',
    capability_stream: 'Stream Capability',
    capability_vision: 'Vision Capability',
  },
  defaultStageLabel: 'Connection Test',
  errorLabels: {
    auth: 'Authentication Failed',
    timeout: 'Request Timeout',
    quota: 'Quota or Rate Limit',
    model_not_found: 'Model Unavailable',
    request_blocked: 'Request Blocked',
    empty_response: 'Empty Response',
    format_error: 'Format Error',
    network_error: 'Network Error',
    invalid_config: 'Invalid Config',
    unsupported_protocol: 'Protocol Not Supported',
    capability_unsupported: 'Capability Unsupported',
    skipped: 'Skipped',
  },
  defaultErrorLabel: 'Test Failed',
  troubleshootingHints: {
    auth: 'Check whether the API Key is valid without extra spaces, and verify organization/project permissions if required.',
    timeout: 'Try again; if timeouts persist, check Base URL, proxy settings, provider region, or firewall rules.',
    quota: 'Check account balance, plan quota, RPM/TPM rate limits, or concurrency limits and try again later.',
    model_not_found: 'Verify that the model name matches the channel protocol, and use "Fetch Models" to inspect available models.',
    empty_response: 'Connected but returned no text content; try a compatible model or disable extra response modes.',
    network_error: 'Check Base URL, proxy, TLS certificates, gateway settings, or local network policies and try again.',
    invalid_config: 'Complete protocol, Base URL, API Key, and model settings before running a connection test.',
    unsupported_protocol: 'Auto-discovery is only available for OpenAI Compatible / DeepSeek channels; maintain the model list manually instead.',
  },
  formatErrorDiscoveryHint: 'The /models response format from this channel is incompatible; enter the model list manually.',
  formatErrorChatHint: 'Unexpected response structure; verify that this channel supports Chat Completions.',
  emptyResponseDiscoveryHint: 'The /models endpoint returned no usable model IDs; check that Base URL targets a compatible models endpoint or enter models manually.',
  reasonHints: {
    missing_api_key: 'API Key is empty or contains no valid comma-separated key; enter at least one valid key before testing.',
    api_key_rejected: 'Provider rejected this API Key; check the key value, org/project permissions, region, and account status.',
    rate_limit: 'Provider triggered RPM/TPM or concurrency rate limits; reduce request frequency or retry later.',
    insufficient_balance: 'Provider reported insufficient balance, billing issue, or quota exhaustion; check your billing status.',
    quota_exceeded: 'Provider reported exhausted quota; check your plan limits, credits, and project quota.',
    provider_blocked: 'Request was blocked by the provider or gateway; check risk controls, geo restrictions, model permissions, content policy, or origin rules.',
    dns_error: 'DNS resolution failed; check the Base URL hostname, proxy, and DNS configuration.',
    tls_error: 'TLS/certificate handshake failed; check HTTPS certificates, relay gateway, or corporate proxy rules.',
    connection_refused: 'Target service refused connection; check the Base URL port, service process, and firewall.',
    model_access_denied: 'This account does not have access to the model; confirm the model is enabled and not restricted.',
    provider_prefix_mismatch: 'Model provider prefix does not match this channel; confirm whether it should use OpenAI-compatible routing.',
    capability_unsupported: 'The selected model or compatibility layer does not support this capability; basic text calls still work, or you can switch models.',
  },
  testModelHintPrefix: (model) => `Tested model: ${model}.`,
  testScopeInfo: 'Basic connectivity tests only check the first model in the list.',
  testModelActionHint: 'If this model is unavailable, reorder or remove it and retry.',
  failureSummaryWithError: (prefix, summary, rawError) => `${prefix}: ${summary} (raw error: ${rawError})`,
  failureSummary: (prefix, summary) => `${prefix}: ${summary}`,
  defaultFailureSummary: 'Test failed',
  capabilitySummary: (passed, failed, skipped) => `Capability checks complete: ${passed} passed / ${failed} failed / ${skipped} skipped`,
  validationEmptyChannelName: 'Channel name cannot be empty and may only contain lowercase letters, numbers, or underscores.',
  validationMixedHermesRoute: 'Mixed Hermes/non-Hermes routes are not supported as primary or fallback models; select a pure Hermes or non-Hermes route.',
  validationNonCanonicalRouteAlias: 'A runtime model uses a non-canonical route alias; reselect a canonical model from the dropdown.',
  validationInvalidPrimaryModel: 'The primary model is not in any enabled channel model list; please reselect.',
  validationInvalidAgentPrimaryModel: 'The Agent primary model has no Agent-safe non-Hermes deployment; please reselect.',
  validationInvalidFallbackModel: 'One or more fallback models are invalid; please reselect.',
  validationInvalidVisionModel: 'The Vision model cannot use a Hermes deployment; please select a non-Hermes route.',
  saveSuccessAi: 'AI configuration saved',
  saveSuccessChannels: 'Channel configuration saved',
  testLoadingText: 'Testing...',
  testSuccessText: (resolvedModel, latencyMs) => (
    `Connected${resolvedModel ? ` · ${resolvedModel}` : ''}${latencyMs ? ` · ${latencyMs} ms` : ''}`
  ),
  testFailureFallback: 'Test failed',
  discoveryLoadingText: 'Fetching model list...',
  discoverySuccessText: (count, latencyMs) => (
    `Fetched ${count} ${count === 1 ? 'model' : 'models'}${latencyMs ? ` · ${latencyMs} ms` : ''}`
  ),
  discoveryFailureFallback: 'Failed to fetch models',
  capabilityCheckingText: 'Checking runtime capabilities...',
  capabilityNoResultsText: 'No capability check results returned',
  capabilityFailureFallback: 'Capability check failed',
  headerTitle: 'AI Model Configuration',
  headerBadge: 'Channel Manager',
  headerDesc: 'Add provider channels to auto-fetch and multi-select models, or enter them manually. Settings sync to your .env file.',
  expandLabel: '▶ Expand',
  collapseLabel: '▼ Collapse',
  quickAddTitle: 'Quick Add Channel',
  quickAddDesc: 'Select a preset provider to create a channel configuration draft.',
  channelCountBadge: (count) => `${count} ${count === 1 ? 'channel' : 'channels'}`,
  addChannelButton: '+ Add Channel',
  selectProviderPlaceholder: 'Select provider',
  channelListTitle: 'Channels',
  enabledChannelsSummary: (enabled, total) => `${enabled}/${total} enabled`,
  emptyChannelsTitle: 'No channels configured',
  emptyChannelsDesc: 'Select a provider preset above and click "+ Add Channel" to get started.',
  runtimeSectionTitle: 'Runtime Parameters',
  runtimeSectionDesc: 'Primary model, fallback models, Vision, and Temperature are saved directly to runtime configuration.',
  runtimeBadge: 'Runtime',
  temperatureLabel: 'Temperature',
  temperatureDesc: 'Controls model randomness (0 = deterministic, 2 = maximum randomness; 0.7 recommended).',
  noAvailableModelsNotice: 'Add at least one enabled channel with models to unlock Primary, Fallback, and Vision model options below.',
  primaryModelLabel: 'Primary Model',
  primaryModelAutoOption: 'Auto (use first available model)',
  agentPrimaryModelLabel: 'Agent Primary Model',
  agentPrimaryModelAutoOption: 'Auto (inherit primary analysis model)',
  fallbackModelsLabel: 'Fallback Models',
  fallbackModelsDesc: 'Fallback models are only used when the primary model fails. The primary model is not duplicated in fallbacks.',
  visionModelLabel: 'Vision Model',
  visionModelAutoOption: 'Auto (follow Vision default routing)',
  yamlActiveNotice: 'Advanced model routing YAML detected: this panel only manages channel entries and connectivity. Runtime primary, fallback, Vision models, and Temperature remain controlled by the general fields below (or by parsed YAML routes, without overwriting your YAML file).',
  savingButton: 'Saving...',
  saveAiConfigButton: 'Save AI Config',
  saveChannelsButton: 'Save Channel Config',
  noUnsavedChanges: 'No unsaved changes',
  saveWarningsTitle: 'Post-save Notices',
};

export const LLM_CHANNEL_EDITOR_TEXT: Record<UiLanguage, LlmChannelEditorLocale> = {
  zh: _llm_channel_editor_text_en,
  en: _llm_channel_editor_text_en,
};
