module.exports = {
    // ... other config
    module: {
        rules: [
            // existing rules
        ],
    },
    ignoreWarnings: [{
        module: /node_modules\/lucide-react/,
        message: /Failed to parse source map/,
    }, ],
};