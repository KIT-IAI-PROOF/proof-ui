window._env_ = {
    EXECUTION_BASE_PATH:"http://localhost:8200",    // proof-orchestrator
    CONFIG_BASE_PATH: "http://localhost:8100",      // proof-config-manager: templates, programs, workflows, blocks, attachments & files REST API
    WEBSOCKET_BASE_PATH: "ws://localhost:8100/ws",  // proof-config-manager: STOMP WebSocket endpoint for live config/execution updates
    FMU_IMPORT_BASE_PATH: "http://localhost:8300",  // FMU importer
    PROOF_VERSION: "Version unknown",
    SILENT_MODE: "false",
    BASE_URL_KEYCLOAK:"http://localhost:8080/realms/proof",
    KEYCLOAK_CLIENT: "proof-public",
    REDIRECT_URI: "http://localhost:3000"
}