import { Chip } from '@mui/material';

const colorMap = { DRAFT: 'default', PUBLISHED: 'success', ARCHIVED: 'warning' };

export default function StatusChip({ status }) {
  return <Chip label={status} color={colorMap[status] || 'default'} size="small" />;
}
