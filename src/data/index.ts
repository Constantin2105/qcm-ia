import type { QCM } from './types';
import { aprioriQCM } from './apriori';
import { arbresQCM } from './arbres';
import { dbscanQCM } from './dbscan';
import { pcaQCM } from './pca';
import { regressionQCM } from './regression';
import { svmQCM } from './svm';

export const allQCMs: QCM[] = [
  aprioriQCM,
  arbresQCM,
  dbscanQCM,
  pcaQCM,
  regressionQCM,
  svmQCM,
];

export type { QCM, Question } from './types';
