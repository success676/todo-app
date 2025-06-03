import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import { Task } from '../types/Task';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number) => void;
  title?: string;
}

export const TaskList = ({ tasks, onToggleTask, title }: TaskListProps) => {
  if (tasks.length === 0) return null;

  return (
    <div>
      {title && <Typography variant="h6" gutterBottom>{title}</Typography>}
      <List>
        {tasks.map((task) => (
          <ListItem key={task.id} disablePadding>
            <ListItemButton onClick={() => onToggleTask(task.id)} dense>
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={task.completed}
                  tabIndex={-1}
                  disableRipple
                />
              </ListItemIcon>
              <ListItemText
                primary={task.text}
                sx={{ textDecoration: task.completed ? 'line-through' : 'none' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
};