class Resource {
    constructor(name, type, usage) {
        this.name = name; // Name of the resource
        this.type = type; // Type of the resource (e.g., CPU, Memory, Disk)
        this.usage = usage; // Current usage of the resource
    }

    // Method to get resource details
    getDetails() {
        return {
            name: this.name,
            type: this.type,
            usage: this.usage,
        };
    }

    // Method to update resource usage
    updateUsage(newUsage) {
        this.usage = newUsage;
    }
}

module.exports = Resource;