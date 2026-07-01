import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useState } from "react";
import { kanbanData } from "../data/dummyData";

const columnColors = {
  pending: "bg-yellow-500",
  confirmed: "bg-green-500",
  cancelled: "bg-red-500",
};

const columnLabels = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};

const Kanban = () => {
  const [columns, setColumns] = useState(kanbanData);

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceCol = [...columns[source.droppableId]];
    const destCol = [...columns[destination.droppableId]];
    const [moved] = sourceCol.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceCol.splice(destination.index, 0, moved);
      setColumns({ ...columns, [source.droppableId]: sourceCol });
    } else {
      destCol.splice(destination.index, 0, moved);
      setColumns({
        ...columns,
        [source.droppableId]: sourceCol,
        [destination.droppableId]: destCol,
      });
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
        Booking Kanban Board
      </h2>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.keys(columns).map((colId) => (
            <div key={colId} className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className={`w-3 h-3 rounded-full ${columnColors[colId]}`}></span>
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {columnLabels[colId]}
                </h3>
                <span className="ml-auto text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
                  {columns[colId].length}
                </span>
              </div>
              <Droppable droppableId={colId}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-32 space-y-3 rounded-lg p-2 transition-colors ${
                      snapshot.isDraggingOver ? "bg-purple-50 dark:bg-gray-700" : ""
                    }`}
                  >
                    {columns[colId].map((item, index) => (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-3 shadow-sm border border-gray-200 dark:border-gray-600 transition-shadow ${
                              snapshot.isDragging ? "shadow-lg ring-2 ring-purple-400" : ""
                            }`}
                          >
                            <p className="text-sm font-medium text-gray-800 dark:text-white">
                              {item.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              👤 {item.user}
                            </p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Kanban;