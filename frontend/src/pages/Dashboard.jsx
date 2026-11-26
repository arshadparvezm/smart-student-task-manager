import { useState, useEffect } from "react";
import api from "../services/api";

function Dashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");

  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/tasks", {
        headers: {
          Authorization: token,
        },
      });

      setTasks(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Medium");
    setStatus("Pending");
    setEditingTask(null);
  };

  const handleAddTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await api.post(
        "/tasks",
        {
          title,
          description,
          dueDate,
          priority,
          status,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert(response.data.message);

      resetForm();
      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add task");
    }
  };

  const handleUpdateTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await api.put(
        `/tasks/${editingTask._id}`,
        {
          title,
          description,
          dueDate,
          priority,
          status,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert(response.data.message);

      resetForm();
      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await api.delete(`/tasks/${id}`, {
        headers: {
          Authorization: token,
        },
      });

      alert(response.data.message);

      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete task");
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);

    setTitle(task.title || "");
    setDescription(task.description || "");

    setDueDate(
      task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : ""
    );

    setPriority(task.priority || "Medium");
    setStatus(task.status || "Pending");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const getPriorityStyle = (priorityValue) => {
    if (priorityValue === "High") {
      return "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200";
    }

    if (priorityValue === "Low") {
      return "bg-green-50 text-green-700 ring-1 ring-inset ring-green-200";
    }

    return "bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-200";
  };

  const getStatusStyle = (statusValue) => {
    if (statusValue === "Completed") {
      return "bg-green-50 text-green-700 ring-1 ring-inset ring-green-200";
    }

    if (statusValue === "In Progress") {
      return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200";
    }

    return "bg-gray-50 text-gray-700 ring-1 ring-inset ring-gray-200";
  };

  const getDueDateInfo = (date) => {
    if (!date) {
      return {
        text: "No due date",
        style: "text-gray-500",
        badge: "",
      };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);

    if (taskDate < today) {
      return {
        text: `Overdue • ${taskDate.toLocaleDateString()}`,
        style: "text-red-600",
        badge: "bg-red-50 text-red-700",
      };
    }

    if (taskDate.getTime() === today.getTime()) {
      return {
        text: "Due Today",
        style: "text-orange-600",
        badge: "bg-orange-50 text-orange-700",
      };
    }

    return {
      text: `Due ${taskDate.toLocaleDateString()}`,
      style: "text-gray-600",
      badge: "",
    };
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" || task.status === filter;

    const matchesSearch =
      task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (task.description || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HEADER */}
<header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

    {/* Brand */}
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-extrabold text-white shadow-sm">
        S
      </div>

      <div>
        <h1 className="text-lg font-extrabold leading-tight tracking-tight text-white">
          Smart Student
        </h1>

        <p className="text-xs font-medium text-slate-400">
          Task Manager
        </p>
      </div>
    </div>

    {/* Logout */}
    <button
      onClick={handleLogout}
     className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:border-red-400 hover:bg-red-950 hover:text-red-300"
    >
      Logout
    </button>

  </div>
</header>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome */}
        <section className="mb-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-600"></span>

            <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Student Dashboard
            </p>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
  MANAGE YOUR TASKS
</h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Stay organized, track your progress, and keep your academic
            tasks under control.
          </p>
        </section>

        {/* STATISTICS */}
<section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

  {/* Total Tasks */}
  <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500">
          Total Tasks
        </p>

        <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          {totalTasks}
        </p>
      </div>

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-sm font-extrabold text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
        T
      </div>
    </div>

    <p className="mt-3 text-xs font-medium text-slate-400">
      All your tasks
    </p>
  </div>


  {/* Pending */}
  <div className="group rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500">
          Pending
        </p>

        <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          {pendingTasks}
        </p>
      </div>

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-sm font-extrabold text-yellow-600 transition group-hover:bg-yellow-500 group-hover:text-white">
        P
      </div>
    </div>

    <p className="mt-3 text-xs font-medium text-slate-400">
      Waiting to start
    </p>
  </div>


  {/* In Progress */}
  <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500">
          In Progress
        </p>

        <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          {inProgressTasks}
        </p>
      </div>

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
        ↗
      </div>
    </div>

    <p className="mt-3 text-xs font-medium text-slate-400">
      Currently working
    </p>
  </div>


  {/* Completed */}
  <div className="group rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500">
          Completed
        </p>

        <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          {completedTasks}
        </p>
      </div>

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-sm font-extrabold text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
        ✓
      </div>
    </div>

    <p className="mt-3 text-xs font-medium text-slate-400">
      Successfully finished
    </p>
  </div>

</section>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* FORM */}
<section className="lg:col-span-1">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

    {/* Form Header */}
    <div className="mb-7">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-sm">
        {editingTask ? "✎" : "+"}
      </div>

      <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
        {editingTask ? "Edit Task" : "Create New Task"}
      </h3>

      <p className="mt-1.5 text-sm leading-5 text-slate-500">
        {editingTask
          ? "Update the details of your task."
          : "Add a new task to your list."}
      </p>
    </div>

    {/* Task Title */}
    <div className="mb-5">
      <label className="mb-2 block text-sm font-bold text-slate-700">
        Task Title
      </label>

      <input
        type="text"
        placeholder="e.g. Complete assignment"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      />
    </div>

    {/* Description */}
    <div className="mb-5">
      <label className="mb-2 block text-sm font-bold text-slate-700">
        Description
      </label>

      <textarea
        placeholder="Add some details about this task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="4"
        className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      />
    </div>

    {/* Due Date */}
    <div className="mb-5">
      <label className="mb-2 block text-sm font-bold text-slate-700">
        Due Date
      </label>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      />
    </div>

    {/* Priority */}
    <div className="mb-5">
      <label className="mb-2 block text-sm font-bold text-slate-700">
        Priority
      </label>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>

    {/* Status */}
    <div className="mb-7">
      <label className="mb-2 block text-sm font-bold text-slate-700">
        Status
      </label>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
    </div>

    {/* Buttons */}
    <div className="flex gap-3">
      <button
        onClick={
          editingTask
            ? handleUpdateTask
            : handleAddTask
        }
        className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-sm transition duration-200 hover:bg-blue-600 active:scale-[0.98]"
      >
        {editingTask ? "Update Task" : "Add Task"}
      </button>

      {editingTask && (
        <button
          onClick={resetForm}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition duration-200 hover:bg-slate-50 active:scale-[0.98]"
        >
          Cancel
        </button>
      )}
    </div>

  </div>
</section>

          {/* TASKS */}
<section className="lg:col-span-2">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

    {/* Tasks Header */}
    <div className="mb-6 border-b border-slate-100 pb-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
              ✓
            </div>

            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              Your Tasks
            </h3>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {filteredTasks.length} task
            {filteredTasks.length !== 1 ? "s" : ""} displayed
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:w-64"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 outline-none transition duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

      </div>
    </div>

    {/* Task List */}
    {filteredTasks.length === 0 ? (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-xl font-bold text-slate-400 shadow-sm">
          ✓
        </div>

        <h4 className="font-extrabold text-slate-900">
          No tasks found
        </h4>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
          Create a new task or search using another keyword.
        </p>

      </div>
    ) : (
      <div className="space-y-4">

        {filteredTasks.map((task) => {
          const dueDateInfo = getDueDateInfo(task.dueDate);

          return (
            <article
              key={task._id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >

              {/* Task Top */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                {/* Task Information */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                        task.status === "Completed"
                          ? "bg-green-500"
                          : task.status === "In Progress"
                          ? "bg-blue-500"
                          : "bg-yellow-500"
                      }`}
                    />

                    <div className="min-w-0">
                      <h4 className="break-words text-lg font-extrabold text-slate-900">
                        {task.title}
                      </h4>

                      {task.description && (
                        <p className="mt-2 break-words text-sm leading-6 text-slate-500">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </div>

                </div>

                {/* Badges */}
                <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getPriorityStyle(
                      task.priority || "Medium"
                    )}`}
                  >
                    {task.priority || "Medium"}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                      task.status || "Pending"
                    )}`}
                  >
                    {task.status || "Pending"}
                  </span>

                </div>
              </div>

              {/* Task Bottom */}
              <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

                {/* Due Date */}
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm">
                    📅
                  </span>

                  <span
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                      dueDateInfo.badge
                    } ${dueDateInfo.style}`}
                  >
                    {dueDateInfo.text}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">

                  <button
                    onClick={() => handleEditTask(task)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 active:scale-95"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    className="rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-600 transition duration-200 hover:bg-red-50 active:scale-95"
                  >
                    Delete
                  </button>

                </div>

              </div>
            </article>
          );
        })}

      </div>
    )}

  </div>
</section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;