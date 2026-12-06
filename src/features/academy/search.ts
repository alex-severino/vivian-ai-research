export type AcademyRecord = {
  id: string;
  title: string;
  aliases: string[];
  text: string;
  passageId: string;
  sourceUrl: string;
  sourceName?: string;
  // Present on studio knowledge passages.
  documentId?: string;
  collection?: 'academy' | 'studio';
  category?: string;
  retrievedAt?: string;
  contentVersion?: string;
};
