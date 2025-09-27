// Import types for graph data
import { GraphData, NodeData, EdgeData } from "./types";

export const mockGraphData: GraphData = {
  nodes: [
    // Model nodes
    {
      id: "1",
      label: "BERT Model",
      type: "Model",
      properties: {
        desc: "Natural language processing model based on Transformers",
        created: "2023-01-15",
        metrics: { accuracy: 0.92, size: 110, latency: 0.03, throughput: 500 },
        version: "1.0.0",
        contributors: ["PersonA", "PersonB", "PersonF"],
        subfields: ["Text Classification", "Question Answering"],
        publications: [
          { title: "BERT Paper", year: 2018 },
          { title: "BERT Advances", year: 2020 },
        ],
        dependencies: ["TensorFlow", "PyTorch"],
        status: "active",
      },
    },
    {
      id: "2",
      label: "Transformer Model",
      type: "Model",
      properties: {
        desc: "Attention mechanism deep learning architecture",
        created: "2017-06-10",
        metrics: { accuracy: 0.95, latency: 0.045, throughput: 450 },
        version: "2.1.0",
        contributors: ["PersonC", "PersonG"],
        subfields: ["Sequence Modeling", "Multimodal"],
        publications: [{ title: "Attention is All You Need", year: 2017 }],
        dependencies: ["NumPy"],
        status: "active",
      },
    },
    {
      id: "6",
      label: "GPT-3 Model",
      type: "Model",
      properties: {
        desc: "Large-scale language model",
        created: "2020-05-28",
        metrics: { accuracy: 0.98, size: 175, throughput: 300 },
        version: "3.0.0",
        contributors: ["PersonD", "PersonE", "PersonH"],
        subfields: ["Generative AI", "Dialogue"],
        publications: [{ title: "GPT-3 Overview", year: 2020 }],
        dependencies: ["CUDA"],
        status: "experimental",
      },
    },
    {
      id: "10",
      label: "ResNet Model",
      type: "Model",
      properties: {
        desc: "Deep residual network",
        created: "2015-12-10",
        metrics: { accuracy: 0.94, size: 50, latency: 0.02 },
        version: "1.2.0",
        contributors: ["PersonI"],
        subfields: ["Image Recognition"],
        publications: [{ title: "Deep Residual Learning", year: 2015 }],
        dependencies: ["Keras"],
        status: "deprecated",
      },
    },

    // Technology nodes
    {
      id: "3",
      label: "Artificial Intelligence",
      type: "Technology",
      properties: {
        desc: "AI technology domain covering multiple subfields",
        created: "1950-01-01",
        subfields: ["Machine Learning", "NLP", "Computer Vision", "Robotics"],
        publications: [{ title: "AI History", year: 1950 }],
        status: "active",
      },
    },
    {
      id: "4",
      label: "Natural Language Processing",
      type: "Technology",
      properties: {
        desc: "Language understanding and generation technology",
        created: "1960-01-01",
        subfields: ["Translation", "Dialogue Systems", "Sentiment Analysis"],
        publications: [{ title: "NLP Foundations", year: 1960 }],
        status: "active",
      },
    },
    {
      id: "7",
      label: "Deep Learning",
      type: "Technology",
      properties: {
        desc: "Neural network-based machine learning",
        created: "2012-01-01",
        subfields: [
          "Convolutional Neural Networks",
          "Recurrent Neural Networks",
          "Generative Adversarial Networks",
        ],
        publications: [{ title: "Deep Learning Rise", year: 2012 }],
        status: "active",
      },
    },
    {
      id: "11",
      label: "Distributed Computing",
      type: "Technology",
      properties: {
        desc: "Multi-node computing technology",
        created: "1990-01-01",
        subfields: ["Parallel Processing", "Cloud Computing"],
        publications: [{ title: "Distributed Systems", year: 1990 }],
        status: "active",
      },
    },

    // Company nodes
    {
      id: "5",
      label: "Company A",
      type: "Company",
      properties: {
        desc: "AI technology research company",
        created: "2015-05-20",
        location: "Silicon Valley",
        employees: 500,
        funding: 10000000,
        status: "active",
      },
    },
    {
      id: "8",
      label: "Company B",
      type: "Company",
      properties: {
        desc: "Cloud computing and AI service provider",
        created: "2010-03-15",
        location: "Beijing",
        employees: 2000,
        funding: 50000000,
        status: "active",
      },
    },
    {
      id: "12",
      label: "Company C",
      type: "Company",
      properties: {
        desc: "Hardware acceleration company",
        created: "2008-07-01",
        location: "Taiwan",
        employees: 300,
        funding: 2000000,
        status: "active",
      },
    },

    // Institution nodes
    {
      id: "9",
      label: "Research Institute X",
      type: "Institution",
      properties: {
        desc: "Academic institution focused on AI research",
        created: "2005-07-01",
        location: "Cambridge",
        funding: 5000000,
        publications: [{ title: "AI Research 2005", year: 2005 }],
        status: "active",
      },
    },
    {
      id: "13",
      label: "Research Institute Y",
      type: "Institution",
      properties: {
        desc: "Neuroscience and AI cross-research institution",
        created: "2010-09-15",
        location: "Paris",
        funding: 3000000,
        publications: [{ title: "NeuroAI Study", year: 2010 }],
        status: "active",
      },
    },
  ],
  edges: [
    // Model relationships
    {
      id: "e1",
      source: "1",
      target: "2",
      type: "Based On",
      properties: {
        weight: 0.8,
        duration: "2 years",
        confidence: 0.85,
        collaborationType: "technical",
      },
    },
    {
      id: "e2",
      source: "1",
      target: "3",
      type: "Uses",
      properties: { weight: 0.6, impact: "medium", budget: 500000 },
    },
    {
      id: "e3",
      source: "2",
      target: "4",
      type: "Applied To",
      properties: { weight: 0.9, relevance: 0.95, iterations: 200 },
    },
    {
      id: "e4",
      source: "6",
      target: "4",
      type: "Optimized For",
      properties: {
        weight: 0.7,
        versionUpdate: "3.1.0",
        endDate: "2025-01-01",
      },
    },
    {
      id: "e5",
      source: "1",
      target: "6",
      type: "Extended By",
      properties: { weight: 0.5, startDate: "2023-06-01", scale: "large" },
    },
    {
      id: "e14",
      source: "10",
      target: "7",
      type: "Depends On",
      properties: { weight: 0.6, evidence: "codebase" },
    },

    // Technology relationships
    {
      id: "e6",
      source: "3",
      target: "7",
      type: "Contains",
      properties: { weight: 0.95, level: "core", duration: "decades" },
    },
    {
      id: "e7",
      source: "4",
      target: "3",
      type: "Subfield Of",
      properties: {
        weight: 0.7,
        relevance: 0.9,
        collaborationType: "research",
      },
    },
    {
      id: "e8",
      source: "7",
      target: "2",
      type: "Supports",
      properties: { weight: 0.85, evidence: "paper", impact: "high" },
    },
    {
      id: "e15",
      source: "11",
      target: "8",
      type: "Enables",
      properties: { weight: 0.8, scale: "enterprise" },
    },

    // Company and institution relationships
    {
      id: "e9",
      source: "5",
      target: "1",
      type: "Developed By",
      properties: { weight: 0.7, budget: 1000000, startDate: "2022-03-01" },
    },
    {
      id: "e10",
      source: "8",
      target: "6",
      type: "Deployed By",
      properties: { weight: 0.8, scale: "global", endDate: "2026-12-31" },
    },
    {
      id: "e11",
      source: "9",
      target: "3",
      type: "Researched By",
      properties: { weight: 0.6, duration: "5 years" },
    },
    {
      id: "e12",
      source: "5",
      target: "8",
      type: "Collaborates With",
      properties: {
        weight: 0.4,
        startDate: "2022-01-01",
        collaborationType: "financial",
      },
    },
    {
      id: "e13",
      source: "12",
      target: "10",
      type: "Accelerated By",
      properties: { weight: 0.75, budget: 800000, endDate: "2024-06-30" },
    },
    {
      id: "e16",
      source: "13",
      target: "7",
      type: "Explores",
      properties: { weight: 0.65, duration: "3 years", evidence: "experiment" },
    },
    {
      id: "e17",
      source: "9",
      target: "13",
      type: "Joint With",
      properties: {
        weight: 0.5,
        startDate: "2023-01-01",
        collaborationType: "research",
      },
    },
  ],
};
