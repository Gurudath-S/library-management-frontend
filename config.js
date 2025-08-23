// Frontend Configuration
const config = {
    // Backend configuration
    backend: {
        // Set this to 'monolith' or 'microservices'
        type: 'microservices', // Default to microservices
        endpoints: {
            monolith: 'http://localhost:8080/api',
            microservices: 'http://localhost:30080/api' // API Gateway
        }
    },
    
    // Get the current API base URL
    getApiBaseUrl() {
        return this.backend.endpoints[this.backend.type];
    },
    
    // Switch backend type
    switchBackend(type) {
        if (type === 'monolith' || type === 'microservices') {
            this.backend.type = type;
            console.log(`Switched to ${type} backend: ${this.getApiBaseUrl()}`);
            return true;
        }
        console.error('Invalid backend type. Use "monolith" or "microservices"');
        return false;
    },
    
    // Get current backend type
    getCurrentBackend() {
        return this.backend.type;
    }
};

// Make config available globally
window.appConfig = config;

// Auto-detect backend based on URL parameter
const urlParams = new URLSearchParams(window.location.search);
const backendParam = urlParams.get('backend');
if (backendParam) {
    config.switchBackend(backendParam);
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
