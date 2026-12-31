type AppEnvironment = {
  apiUrl: string;
};

const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

export const environment: AppEnvironment = {
  apiUrl: apiUrl || 'http://localhost:8000',
};
