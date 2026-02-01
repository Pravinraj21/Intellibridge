// Mock data for IntelliBridge

export interface CodeAnalysis {
  id: string
  fileName: string
  functionName: string
  summary: string
  linesOfCode: number
  complexity: number
  dependencies: number
}

export interface DependencyNode {
  id: string
  name: string
  couplingLevel: number
  type: 'module' | 'function' | 'class'
}

export interface DependencyEdge {
  source: string
  target: string
  weight: number
}

export interface RiskMetric {
  module: string
  riskScore: number
  complexity: number
  dependencyDepth: number
  linesOfCode: number
  classification: 'low' | 'medium' | 'high'
}

export interface ModernizationSuggestion {
  module: string
  riskScore: number
  suggestions: Array<{
    type: 'api' | 'refactor' | 'containerize'
    description: string
    priority: 'high' | 'medium' | 'low'
    estimatedEffort: string
  }>
}

// Mock code analysis data
export const mockCodeAnalysis: CodeAnalysis[] = [
  {
    id: '1',
    fileName: 'data_processor.py',
    functionName: 'process_legacy_data',
    summary: 'Processes incoming data from legacy database connections with custom parsing logic',
    linesOfCode: 487,
    complexity: 12,
    dependencies: 8,
  },
  {
    id: '2',
    fileName: 'data_processor.py',
    functionName: 'validate_input',
    summary: 'Validates input parameters against multiple criteria with regex patterns',
    linesOfCode: 156,
    complexity: 6,
    dependencies: 3,
  },
  {
    id: '3',
    fileName: 'auth_handler.py',
    functionName: 'authenticate_user',
    summary: 'Handles user authentication using outdated session management approach',
    linesOfCode: 234,
    complexity: 9,
    dependencies: 5,
  },
  {
    id: '4',
    fileName: 'auth_handler.py',
    functionName: 'generate_token',
    summary: 'Generates security tokens using deprecated cryptographic methods',
    linesOfCode: 78,
    complexity: 4,
    dependencies: 2,
  },
  {
    id: '5',
    fileName: 'report_generator.py',
    functionName: 'generate_pdf_report',
    summary: 'Generates PDF reports with hardcoded formatting and layout specifications',
    linesOfCode: 312,
    complexity: 14,
    dependencies: 6,
  },
  {
    id: '6',
    fileName: 'config_manager.py',
    functionName: 'load_configuration',
    summary: 'Loads configuration from multiple file formats with custom parsers',
    linesOfCode: 189,
    complexity: 7,
    dependencies: 4,
  },
]

// Mock dependency graph data
export const mockDependencyNodes: DependencyNode[] = [
  { id: 'data_processor', name: 'data_processor', couplingLevel: 8, type: 'module' },
  { id: 'auth_handler', name: 'auth_handler', couplingLevel: 6, type: 'module' },
  { id: 'report_generator', name: 'report_generator', couplingLevel: 5, type: 'module' },
  { id: 'config_manager', name: 'config_manager', couplingLevel: 9, type: 'module' },
  { id: 'db_connector', name: 'db_connector', couplingLevel: 7, type: 'module' },
  { id: 'cache_layer', name: 'cache_layer', couplingLevel: 4, type: 'module' },
  { id: 'utils', name: 'utils', couplingLevel: 10, type: 'module' },
]

export const mockDependencyEdges: DependencyEdge[] = [
  { source: 'data_processor', target: 'db_connector', weight: 1 },
  { source: 'data_processor', target: 'utils', weight: 1 },
  { source: 'data_processor', target: 'cache_layer', weight: 0.8 },
  { source: 'auth_handler', target: 'config_manager', weight: 1 },
  { source: 'auth_handler', target: 'utils', weight: 1 },
  { source: 'report_generator', target: 'data_processor', weight: 1 },
  { source: 'report_generator', target: 'utils', weight: 0.9 },
  { source: 'config_manager', target: 'utils', weight: 1 },
  { source: 'db_connector', target: 'cache_layer', weight: 1 },
  { source: 'db_connector', target: 'utils', weight: 0.8 },
]

// Mock risk metrics
export const mockRiskMetrics: RiskMetric[] = [
  {
    module: 'data_processor',
    riskScore: 85,
    complexity: 12,
    dependencyDepth: 5,
    linesOfCode: 487,
    classification: 'high',
  },
  {
    module: 'auth_handler',
    riskScore: 72,
    complexity: 9,
    dependencyDepth: 4,
    linesOfCode: 234,
    classification: 'high',
  },
  {
    module: 'report_generator',
    riskScore: 68,
    complexity: 14,
    dependencyDepth: 3,
    linesOfCode: 312,
    classification: 'medium',
  },
  {
    module: 'config_manager',
    riskScore: 55,
    complexity: 7,
    dependencyDepth: 2,
    linesOfCode: 189,
    classification: 'medium',
  },
  {
    module: 'db_connector',
    riskScore: 42,
    complexity: 5,
    dependencyDepth: 2,
    linesOfCode: 156,
    classification: 'low',
  },
  {
    module: 'cache_layer',
    riskScore: 28,
    complexity: 3,
    dependencyDepth: 1,
    linesOfCode: 98,
    classification: 'low',
  },
]

// Mock modernization suggestions
export const mockModernizationSuggestions: ModernizationSuggestion[] = [
  {
    module: 'data_processor',
    riskScore: 85,
    suggestions: [
      {
        type: 'api',
        description: 'Expose data processing logic as REST API endpoints using FastAPI or Flask',
        priority: 'high',
        estimatedEffort: '3-4 weeks',
      },
      {
        type: 'refactor',
        description: 'Break down into smaller, single-purpose functions following SOLID principles',
        priority: 'high',
        estimatedEffort: '2-3 weeks',
      },
      {
        type: 'containerize',
        description: 'Containerize the module using Docker for consistent deployment',
        priority: 'medium',
        estimatedEffort: '1 week',
      },
    ],
  },
  {
    module: 'auth_handler',
    riskScore: 72,
    suggestions: [
      {
        type: 'refactor',
        description: 'Migrate to OAuth2 or JWT-based authentication with modern libraries',
        priority: 'high',
        estimatedEffort: '2-3 weeks',
      },
      {
        type: 'api',
        description: 'Extract auth service into separate microservice',
        priority: 'high',
        estimatedEffort: '3 weeks',
      },
      {
        type: 'containerize',
        description: 'Deploy as independent container for scalability',
        priority: 'medium',
        estimatedEffort: '1 week',
      },
    ],
  },
  {
    module: 'report_generator',
    riskScore: 68,
    suggestions: [
      {
        type: 'api',
        description: 'Create report generation API with parameterized templates',
        priority: 'high',
        estimatedEffort: '2 weeks',
      },
      {
        type: 'refactor',
        description: 'Use template engine like Jinja2 for dynamic report generation',
        priority: 'medium',
        estimatedEffort: '1 week',
      },
    ],
  },
  {
    module: 'config_manager',
    riskScore: 55,
    suggestions: [
      {
        type: 'refactor',
        description: 'Standardize configuration using environment variables and config files',
        priority: 'medium',
        estimatedEffort: '1 week',
      },
      {
        type: 'api',
        description: 'Expose configuration API for dynamic updates',
        priority: 'low',
        estimatedEffort: '1 week',
      },
    ],
  },
]
