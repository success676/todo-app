import { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { useTasks } from './hooks/useTasks';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { TasksSummary } from './components/TasksSummary';
import { ClearCompleted } from './components/ClearCompleted';

function App() {
  const { tasks, addTask, toggleTask, clearCompleted } = useTasks();
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed'>('all');

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        ToDo App
      </Typography>

      <Paper elevation={3} sx={{ p: 3 }}>
        <TaskInput onAddTask={addTask} />

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <Button
            variant={activeTab === 'all' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('all')}>
            Все задачи
          </Button>
          <Button
            variant={activeTab === 'active' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('active')}>
            Активные
          </Button>
          <Button
            variant={activeTab === 'completed' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('completed')}>
            Завершенные
          </Button>
        </div>

        {activeTab === 'all' && (
          <TaskList tasks={tasks} onToggleTask={toggleTask} title="Все задачи" />
        )}

        {activeTab === 'active' && (
          <TaskList tasks={activeTasks} onToggleTask={toggleTask} title="Активные задачи" />
        )}

        {activeTab === 'completed' && (
          <TaskList tasks={completedTasks} onToggleTask={toggleTask} title="Завершенные задачи" />
        )}

        <TasksSummary tasks={tasks} />
        <ClearCompleted
          onClearCompleted={clearCompleted}
          hasCompletedTasks={completedTasks.length > 0}
        />
      </Paper>
    </Container>
  );
}

export default App;
