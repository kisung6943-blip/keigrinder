export interface AssemblyStep {
  id: number;
  title: string;
  description: string;
  warning?: string;
  checklistText: string;
  highlightCoordinates: string; // descriptive location for user
}

export interface FAQItem {
  id: string;
  question: string;
  symptom: string;
  answer: string;
  solutionSteps: string[];
  visualWarning?: string;
}

export interface VerificationData {
  buyerName: string;
  buyerPhone: string;
  isAgreedRoastedSesame: boolean;
  isAgreedAssemblyOrder: boolean;
  isAgreedTroubleshooting: boolean;
  certifiedAt?: string;
  certificateId?: string;
}
