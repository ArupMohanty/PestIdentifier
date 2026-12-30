# Pest Control PWA

## Overview
This project is a Progressive Web Application (PWA) designed to help homeowners quickly identify pests and receive instant, approximate quotes for pest control services. The application aims to convert anxious users into qualified leads for a pest control business.

## Features
- **Pest Identification**: Users can identify pests by answering questions or selecting options.
- **Instant Quotes**: Collect user information to generate instant quotes for pest control services.
- **Lead Capture**: Capture user leads for follow-up by the pest control business.
- **Responsive Design**: The application is designed to work seamlessly on both web and mobile platforms.

## Project Structure
```
│   │   ├── PestIdentifier.tsx
│   │   ├── QuoteForm.tsx
│   │   └── LeadCapture.tsx
│   ├── services
│   │   └── api.ts
│   ├── hooks
│   │   ├── useForm.ts
│   │   └── usePestDetection.ts
│   ├── pages
│   │   ├── Home.tsx
│   │   └── Results.tsx
│   ├── assets
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd pest-control-pwa
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Usage
- Open the application in your web browser or mobile device.
- Follow the prompts to identify pests and receive quotes.
- Submit your information to capture leads for pest control services.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.