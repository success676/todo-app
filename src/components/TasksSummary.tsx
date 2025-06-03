import Typography from '@mui/material/Typography';
import { Task } from '../types/Task';

interface TasksSummaryProps {
  tasks: Task[];
}

export const TasksSummary = ({ tasks }: TasksSummaryProps) => {
  const remainingTasks = tasks.filter(task => !task.completed).length;

  return (
    <Typography variant="subtitle1" sx={{ mt: 2 }}>
      Осталось выполнить: {remainingTasks}
    </Typography>
  );
};