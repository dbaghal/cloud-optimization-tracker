# Cloud Optimization Tracker

This project is a Cloud Optimization Tracker application that utilizes the Agentic API to monitor and optimize resource usage in cloud environments. The application features a Vue.js dashboard for visualizing optimization metrics and analytics.

## Project Structure

The project is divided into two main parts: the frontend and the backend.

### Frontend

The frontend is built using Vue.js and includes the following components:

- **Dashboard.vue**: The main interface for displaying optimization metrics and analytics.
- **OptimizationChart.vue**: A component that visualizes optimization data in a chart format.
- **ResourceUsage.vue**: A component that displays resource usage statistics.
- **Home.vue**: The landing page of the application.
- **Analytics.vue**: A view that presents detailed analytics and reports.

The frontend also includes routing and state management using Vue Router and Vuex.

### Backend

The backend is responsible for handling API requests and interacting with the Agentic API. It includes:

- **Controllers**: Functions that handle optimization-related requests and responses.
- **Models**: Data structures representing resources in the application.
- **Routes**: API routes linking to the appropriate controller functions.
- **Services**: Functions that interact with the Agentic API.
- **Utilities**: Helper functions for various tasks.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd cloud-optimization-tracker
   ```

2. Install the required dependencies for both frontend and backend:
   ```
   cd frontend
   npm install
   cd ../backend
   npm install
   ```

3. Set up environment variables for the backend by creating a `.env` file based on the provided template.

## Usage

To run the frontend application, navigate to the frontend directory and execute:
```
npm run dev
```

To run the backend application, navigate to the backend directory and execute:
```
node src/app.js
```

## Testing

To run the unit tests for the frontend and backend, use:
```
cd frontend
npm run test
cd ../backend
npm run test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details."# cloud-optimization-tracker" 
