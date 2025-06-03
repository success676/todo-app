import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('ToDo App', () => {
  test('renders the app title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ToDo App/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('adds a new task', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Добавить новую задачу/i);
    const addButton = screen.getByText(/Добавить/i);

    fireEvent.change(input, { target: { value: 'Новая задача' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/Новая задача/i)).toBeInTheDocument();
  });

  test('toggles task completion', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Добавить новую задачу/i);
    const addButton = screen.getByText(/Добавить/i);

    fireEvent.change(input, { target: { value: 'Задача для переключения' } });
    fireEvent.click(addButton);

    const task = screen.getByText(/Задача для переключения/i);
    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).not.toBeChecked();
    fireEvent.click(task);
    expect(checkbox).toBeChecked();
  });

  test('clears completed tasks', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Добавить новую задачу/i);
    const addButton = screen.getByText(/Добавить/i);

    fireEvent.change(input, { target: { value: 'Задача для очистки' } });
    fireEvent.click(addButton);

    const task = screen.getByText(/Задача для очистки/i);
    fireEvent.click(task);

    const clearButton = screen.getByText(/Очистить выполненные/i);
    fireEvent.click(clearButton);

    expect(screen.queryByText(/Задача для очистки/i)).not.toBeInTheDocument();
  });
});
