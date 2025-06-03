import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';

interface ClearCompletedProps {
  onClearCompleted: () => void;
  hasCompletedTasks: boolean;
}

export const ClearCompleted = ({ onClearCompleted, hasCompletedTasks }: ClearCompletedProps) => {
  if (!hasCompletedTasks) return null;

  return (
    <Button
      variant="outlined"
      color="error"
      startIcon={<DeleteIcon />}
      onClick={onClearCompleted}
      sx={{ mt: 2 }}
    >
      Очистить выполненные
    </Button>
  );
};