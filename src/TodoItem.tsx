import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id : number;
  text: string;
  priority: Priority
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected: boolean;
    onToggleSelect: (id: number) => void;
}
const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect }: Props) => {
  return (
    <li className="p-3 ">
        
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <input 
                    type="checkbox" 
                    className="checkbox checkbox-primary checkbox-sm" 
                    checked={isSelected} 
                    aria-label={`Marquer la tâche '${todo.text}' comme terminée`} 
                    onChange={() => onToggleSelect(todo.id)}
                />

                <span className="text-md font-bold">{todo.text}</span>
                <span>
                    {todo.priority === "Urgente" && <span className="badge badge-sm badge-soft badge-primary">Urgente</span>}
                    {todo.priority === "Moyenne" && <span className="badge badge-sm badge-soft badge-warning">Moyenne</span>}
                    {todo.priority === "Basse" && <span className="badge badge-sm badge-soft badge-secondary">Basse</span>}
                    

                </span>
            </div>

            <div>
                <button  onClick={onDelete} className="btn btn-sm btn-error btn-soft">
                    <Trash className="w-4 h-4" />
                </button>
            </div>

        </div>

    </li>
  )
}

export default TodoItem;
