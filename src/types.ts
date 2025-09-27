// Define interface for node metrics
export interface NodeMetrics {
  accuracy?: number;
  size?: number;
  latency?: number;
  throughput?: number;
}

// Define interface for node properties
export interface NodeProperties {
  desc: string;
  created?: string;
  metrics?: NodeMetrics;
  version?: string;
  contributors?: string[];
  subfields?: string[];
  location?: string;
  employees?: number;
  funding?: number;
  publications?: { title: string; year: number }[];
  dependencies?: string[];
  status?: "active" | "deprecated" | "experimental";
}

// Define interface for edge properties
export interface EdgeProperties {
  weight?: number;
  duration?: string;
  confidence?: number;
  impact?: string;
  iterations?: number;
  versionUpdate?: string;
  level?: string;
  evidence?: string;
  budget?: number;
  scale?: string;
  relevance?: number;
  startDate?: string;
  endDate?: string;
  collaborationType?: "technical" | "financial" | "research";
}

// Define interface for node data
export interface NodeData {
  id: string;
  label: string;
  type: string;
  properties: NodeProperties;
}

// Define interface for edge data
export interface EdgeData {
  id: string;
  source: string;
  target: string;
  type: string;
  properties: EdgeProperties;
}

// Define interface for graph data
export interface GraphData {
  nodes: NodeData[];
  edges: EdgeData[];
}
