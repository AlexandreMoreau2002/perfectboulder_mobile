/**
 * Configuration DEBUG
 * Fichier centralisé pour gérer les comportements de debug
 *
 * Les variables d'env sont chargées depuis le fichier `.env`
 * Voir `.env.example` pour la configuration complète
 */

// Helper pour parser les variables d'env (string → boolean)
const parseEnvBool = (value: string | undefined, defaultValue: boolean = false): boolean => {
  if (!value) return defaultValue;
  return value.toLowerCase() === 'true' || value === '1';
};

const parseEnvInt = (value: string | undefined, defaultValue: number = 0): number => {
  if (!value) return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const DEBUG = {
  // Global debug toggle
  ENABLED: __DEV__ || parseEnvBool(process.env.DEBUG, false),

  // Simulate network delays (en ms)
  NETWORK_DELAY: parseEnvInt(process.env.NETWORK_DELAY, 0),

  // Mock API responses (pour dev rapide sans backend)
  MOCK_API: parseEnvBool(process.env.MOCK_API, false),
};

/**
 * Logger structuré pour debugging
 */
export const debugLog = {
  /**
   * Log API calls
   */
  api: (method: string, url: string, data?: unknown): void => {
    if (!DEBUG.API) return;
    console.log(
      `%c[API] ${method.toUpperCase()} ${url}`,
      'color: #0066cc; font-weight: bold'
    );
    if (data) console.log('payload:', data);
  },

  /**
   * Log API responses
   */
  apiResponse: (method: string, url: string, response: unknown, duration: number): void => {
    if (!DEBUG.API) return;
    console.log(
      `%c[API RESPONSE] ${method.toUpperCase()} ${url} (${duration}ms)`,
      'color: #00aa00; font-weight: bold'
    );
    console.log('response:', response);
  },

  /**
   * Log API errors
   */
  apiError: (method: string, url: string, error: unknown, duration: number): void => {
    if (!DEBUG.API) return;
    console.error(
      `%c[API ERROR] ${method.toUpperCase()} ${url} (${duration}ms)`,
      'color: #dd0000; font-weight: bold'
    );
    console.error('error:', error);
  },

  /**
   * Log state changes
   */
  stateChange: (name: string, prevState: unknown, newState: unknown): void => {
    if (!DEBUG.STATE) return;
    console.log(
      `%c[STATE] ${name}`,
      'color: #ff6600; font-weight: bold'
    );
    console.log('prev:', prevState);
    console.log('new:', newState);
  },

  /**
   * Log component renders
   */
  render: (componentName: string, props?: unknown): void => {
    if (!DEBUG.RENDER) return;
    console.log(
      `%c[RENDER] ${componentName}`,
      'color: #9900ff; font-weight: bold'
    );
    if (props) console.log('props:', props);
  },

  /**
   * Log navigation
   */
  navigation: (action: string, params?: unknown): void => {
    if (!DEBUG.NAVIGATION) return;
    console.log(
      `%c[NAV] ${action}`,
      'color: #00cccc; font-weight: bold'
    );
    if (params) console.log('params:', params);
  },

  /**
   * Log errors
   */
  error: (context: string, error: Error): void => {
    if (!DEBUG.ERRORS) return;
    console.error(
      `%c[ERROR] ${context}`,
      'color: #ff0000; font-weight: bold'
    );
    console.error('error:', error);
    console.error('stack:', error.stack);
  },

  /**
   * Log animations
   */
  animation: (animationName: string, duration: number): void => {
    if (!DEBUG.ANIMATIONS) return;
    console.log(
      `%c[ANIM] ${animationName} (${duration}ms)`,
      'color: #cccc00; font-weight: bold'
    );
  },
};

/**
 * Conditions IF DEBUG pour contrôler comportement
 */
export const withDebug = {
  /**
   * Exécute une fonction seulement en mode debug
   */
  if: (callback: () => void): void => {
    if (DEBUG.ENABLED) callback();
  },

  /**
   * Ajoute un delay aux appels API pour simuler latence réseau
   */
  async withNetworkDelay<T>(promise: Promise<T>): Promise<T> {
    if (DEBUG.NETWORK_DELAY > 0) {
      await new Promise((resolve) => setTimeout(resolve, DEBUG.NETWORK_DELAY));
    }
    return promise;
  },

  /**
   * Simule une erreur API si activé
   */
  async simulateError<T>(promise: Promise<T>, errorRate: number = 0.5): Promise<T> {
    if (DEBUG.SIMULATE_ERRORS && Math.random() < errorRate) {
      throw new Error('Simulated API error');
    }
    return promise;
  },
};
