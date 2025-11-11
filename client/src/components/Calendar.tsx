import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Event {
  id: number;
  title: string;
  description?: string;
  date: string;
  startTime: string;
  endTime?: string;
}

interface CalendarProps {
  isAdmin?: boolean;
  token?: string;
}

export default function Calendar({ isAdmin = false, token }: CalendarProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    startTime: "09:00",
    endTime: "10:00",
  });
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  // Cargar eventos
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch("/api/events");
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddEvent = async () => {
    if (!newEvent.title || !newEvent.date || !newEvent.startTime) {
      alert("Por favor completa los campos requeridos");
      return;
    }

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newEvent),
      });

      if (response.ok) {
        const data = await response.json();
        setEvents([...events, data]);
        setNewEvent({
          title: "",
          description: "",
          date: new Date().toISOString().split("T")[0],
          startTime: "09:00",
          endTime: "10:00",
        });
        setShowDialog(false);
        alert("Evento agregado correctamente");
      } else {
        alert("Error al agregar el evento");
      }
    } catch (error) {
      console.error("Error adding event:", error);
      alert("Error al agregar el evento");
    }
  };

  const handleUpdateEvent = async () => {
    if (!editingEvent || !editingEvent.title || !editingEvent.date || !editingEvent.startTime) {
      alert("Por favor completa los campos requeridos");
      return;
    }

    try {
      const response = await fetch(`/api/events/${editingEvent.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingEvent),
      });

      if (response.ok) {
        setEvents(events.map((e) => (e.id === editingEvent.id ? editingEvent : e)));
        setEditingEvent(null);
        setShowDialog(false);
        alert("Evento actualizado correctamente");
      } else {
        alert("Error al actualizar el evento");
      }
    } catch (error) {
      console.error("Error updating event:", error);
      alert("Error al actualizar el evento");
    }
  };

  const handleDeleteEvent = async (id: number) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este evento?")) {
      return;
    }

    try {
      const response = await fetch(`/api/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setEvents(events.filter((e) => e.id !== id));
        alert("Evento eliminado correctamente");
      } else {
        alert("Error al eliminar el evento");
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Error al eliminar el evento");
    }
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const getEventsForDate = (date: string) => {
    return events.filter((e) => e.date === date);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" });

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold capitalize">{monthName}</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
            >
              ← Anterior
            </Button>
            <Button
              variant="outline"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
            >
              Siguiente →
            </Button>
            {isAdmin && (
              <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-green-500 text-white hover:bg-green-600">+ Agregar Evento</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingEvent ? "Editar Evento" : "Nuevo Evento"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Título *</label>
                      <Input
                        value={editingEvent ? editingEvent.title : newEvent.title}
                        onChange={(e) =>
                          editingEvent
                            ? setEditingEvent({ ...editingEvent, title: e.target.value })
                            : setNewEvent({ ...newEvent, title: e.target.value })
                        }
                        placeholder="Título del evento"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Descripción</label>
                      <Input
                        value={editingEvent ? editingEvent.description || "" : newEvent.description}
                        onChange={(e) =>
                          editingEvent
                            ? setEditingEvent({ ...editingEvent, description: e.target.value })
                            : setNewEvent({ ...newEvent, description: e.target.value })
                        }
                        placeholder="Descripción del evento"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Fecha *</label>
                      <Input
                        type="date"
                        value={editingEvent ? editingEvent.date : newEvent.date}
                        onChange={(e) =>
                          editingEvent
                            ? setEditingEvent({ ...editingEvent, date: e.target.value })
                            : setNewEvent({ ...newEvent, date: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Hora de inicio *</label>
                        <Input
                          type="time"
                          value={editingEvent ? editingEvent.startTime : newEvent.startTime}
                          onChange={(e) =>
                            editingEvent
                              ? setEditingEvent({ ...editingEvent, startTime: e.target.value })
                              : setNewEvent({ ...newEvent, startTime: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Hora de fin</label>
                        <Input
                          type="time"
                          value={editingEvent ? editingEvent.endTime || "" : newEvent.endTime}
                          onChange={(e) =>
                            editingEvent
                              ? setEditingEvent({ ...editingEvent, endTime: e.target.value })
                              : setNewEvent({ ...newEvent, endTime: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" onClick={() => setShowDialog(false)}>
                        Cancelar
                      </Button>
                      <Button
                        className="bg-blue-500 text-white hover:bg-blue-600"
                        onClick={editingEvent ? handleUpdateEvent : handleAddEvent}
                      >
                        {editingEvent ? "Actualizar" : "Agregar"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Calendario */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sab"].map((day) => (
              <div key={day} className="text-center font-bold text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              const dateStr = day
                ? formatDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))
                : "";
              const dayEvents = day ? getEventsForDate(dateStr) : [];

              return (
                <div
                  key={index}
                  className={`min-h-24 p-2 border rounded ${
                    day ? "bg-white border-gray-200" : "bg-gray-50 border-gray-100"
                  }`}
                >
                  {day && (
                    <>
                      <div className="font-bold text-gray-800 mb-1">{day}</div>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map((event) => (
                          <div
                            key={event.id}
                            className="text-xs bg-blue-100 text-blue-800 p-1 rounded cursor-pointer hover:bg-blue-200"
                            onClick={() => {
                              if (isAdmin) {
                                setEditingEvent(event);
                                setShowDialog(true);
                              }
                            }}
                            title={event.title}
                          >
                            {event.title.substring(0, 10)}...
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-gray-600">+{dayEvents.length - 2} más</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lista de eventos */}
      <div>
        <h3 className="text-xl font-bold mb-4">Próximos Eventos</h3>
        {isLoading ? (
          <p className="text-gray-600">Cargando eventos...</p>
        ) : events.length === 0 ? (
          <p className="text-gray-600">No hay eventos programados</p>
        ) : (
          <div className="space-y-3">
            {events
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map((event) => (
                <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold text-lg text-gray-800">{event.title}</h4>
                      {event.description && <p className="text-gray-600 text-sm">{event.description}</p>}
                      <p className="text-gray-500 text-sm mt-2">
                        📅 {new Date(event.date).toLocaleDateString("es-ES")} • 🕐 {event.startTime}
                        {event.endTime && ` - ${event.endTime}`}
                      </p>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-blue-500 hover:text-blue-700"
                          onClick={() => {
                            setEditingEvent(event);
                            setShowDialog(true);
                          }}
                        >
                          Editar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-500 hover:text-red-700"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          Eliminar
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
