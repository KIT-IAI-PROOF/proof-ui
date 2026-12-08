/// <reference types="vite/client" />

interface Window {
    _env_: {
        EXECUTION_BASE_PATH: string,    // proof-orchestrator
        CONFIG_BASE_PATH: string,      // proof-config-manager: templates, programs, workflows, blocks, attachments & files REST API
        WEBSOCKET_BASE_PATH: string,  // proof-config-manager: STOMP WebSocket endpoint for live config/execution updates
        FMU_IMPORT_BASE_PATH: string,  // FMU importer
        PROOF_VERSION: string,
        SILENT_MODE: string,
        BASE_URL_KEYCLOAK: string,
        KEYCLOAK_CLIENT: string,
        REDIRECT_URI: string
    }
}