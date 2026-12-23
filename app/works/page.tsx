import { api } from '@/services/api';
import WorksClient from '@/components/works/WorksClient';

export default async function WorksPage() {
  const works = await api.works.getAll();
  return <WorksClient works={works} />;
}
