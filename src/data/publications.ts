export interface Publication {
  id: string
  type: 'journal' | 'conference'
  status: 'published' | 'under-review'
  featured: boolean
  title: string
  authors: string
  venue: string
  year: string
  abstract: string
  doi: string | null
  badges: string[]
  area: string
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'j2',
    status: 'under-review',
    type: 'journal',
    featured: true,
    title:
      'Hybrid Manifold-Guided Multiscale Fusion and Attention Calibration in Vision Transformers for Robust Explainable Multiclass Brain Tumor Classification',
    authors: 'N. Acharjee, D. Hazarika, M. Chakraborty, V. K. Nath',
    venue: 'Under Review',
    year: '2025',
    abstract:
      'We propose a manifold-guided hybrid attention mechanism for Vision Transformers that fuses Stiefel, hyperbolic, and doubly-stochastic manifold representations with multiscale adaptive modulation to enable explainable and robust brain MRI classification across multiple tumor categories.',
    doi: null,
    badges: ['Submitted'],
    area: 'Explainable AI · Medical Imaging',
  },
  {
    id: 'j1',
    status: 'published',
    type: 'journal',
    featured: false,
    title:
      'Investigation of High-k Dielectric Passivation Effects on DC Performance of AlN/β-Ga₂O₃ HEMTs',
    authors: 'N. Acharjee, S. Singh, A. P. Dadi, S. Bordoloi, A. Ray',
    venue: 'Semiconductors, vol. 59, no. 5, pp. 452–464',
    year: 'May 2025',
    abstract:
      'A systematic investigation of high-k dielectric passivation effects on the DC performance characteristics of AlN/β-Ga₂O₃ high-electron-mobility transistors.',
    doi: 'https://doi.org/10.1134/S1063782624602632',
    badges: ['Paper'],
    area: 'Semiconductor Devices',
  },
  {
    id: 'c2',
    status: 'published',
    type: 'conference',
    featured: true,
    title:
      'Automated ECG-Based Diagnosis of Cardiac Disorders Using an Effective Deep Learning Model',
    authors: 'N. P. Das, D. Hazarika, N. Acharjee, M. Chakraborty, V. K. Nath',
    venue: 'Lecture Notes in Networks and Systems (Springer), pp. 308–318',
    year: 'Jan. 2026',
    abstract:
      'A novel ResNet-inspired 1D CNN with a custom Compress–Process–Expand residual bottleneck for automated ECG analysis and multiclass classification of cardiovascular diseases with robust hierarchical feature learning.',
    doi: 'https://doi.org/10.1007/978-3-032-27160-0_29',
    badges: ['Paper'],
    area: 'Deep Learning · Cardiology',
  },
  {
    id: 'c1',
    status: 'published',
    type: 'conference',
    featured: false,
    title:
      'An Efficient Deep Learning Approach for EEG-Based Seizure Prediction',
    authors: 'B. Lickson, D. Hazarika, M. Chakraborty, N. Acharjee, V. K. Nath',
    venue: 'Lecture Notes in Networks and Systems (Springer), pp. 380–389',
    year: 'Jan. 2026',
    abstract:
      'A lightweight 0.53M parameter end-to-end CNN using Butterworth filtering and MFCC-based feature extraction for automated preictal and interictal classification from EEG signals.',
    doi: 'https://doi.org/10.1007/978-3-032-27563-9_35',
    badges: ['Paper'],
    area: 'Signal Processing · Neurology',
  },
]
