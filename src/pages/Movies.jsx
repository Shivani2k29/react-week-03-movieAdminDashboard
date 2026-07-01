import { useState } from "react";
import { moviesData } from "../data/dummyData";
import { Pencil, Trash2, Plus, Search } from "lucide-react";

const statusColors = {
  Running: "bg-green-100 text-green-700",
  Upcoming: "bg-blue-100 text-blue-700",
  Ended: "bg-red-100 text-red-700",
};

const Movies = () => {
  const [movies, setMovies] = useState(moviesData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editMovie, setEditMovie] = useState(null);
  const [form, setForm] = useState({ title: "", genre: "", tickets: "", revenue: "", status: "Running" });

  const itemsPerPage = 4;

  const filtered = movies.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || m.status === filter;
    return matchSearch && matchFilter;
  });

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const handleDelete = (id) => setMovies(movies.filter((m) => m.id !== id));

  const handleEdit = (movie) => {
    setEditMovie(movie);
    setForm(movie);
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditMovie(null);
    setForm({ title: "", genre: "", tickets: "", revenue: "", status: "Running" });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editMovie) {
      setMovies(movies.map((m) => (m.id === editMovie.id ? { ...form, id: editMovie.id } : m)));
    } else {
      setMovies([...movies, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Movies Table</h2>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          <Plus size={16} /> Add Movie
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 w-full sm:w-64">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="bg-transparent text-sm outline-none text-gray-700 dark:text-gray-200 w-full"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
        >
          <option>All</option>
          <option>Running</option>
          <option>Upcoming</option>
          <option>Ended</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            <tr>
              <th className="px-6 py-3 text-left">#</th>
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Genre</th>
              <th className="px-6 py-3 text-left">Tickets</th>
              <th className="px-6 py-3 text-left">Revenue</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {paginated.map((movie, index) => (
              <tr key={movie.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td className="px-6 py-4 font-medium text-gray-800 dark:text-white">{movie.title}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{movie.genre}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{movie.tickets}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{movie.revenue}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[movie.status]}`}>
                    {movie.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button onClick={() => handleEdit(movie)} className="p-1 text-blue-500 hover:bg-blue-50 dark:hover:bg-gray-600 rounded">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => handleDelete(movie.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-gray-600 rounded">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
        <span>Showing {paginated.length} of {filtered.length} movies</span>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-lg border ${currentPage === i + 1 ? "bg-purple-600 text-white border-purple-600" : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              {editMovie ? "Edit Movie" : "Add Movie"}
            </h3>
            <div className="space-y-3">
              {["title", "genre", "tickets", "revenue"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg px-4 py-2 text-sm outline-none"
                />
              ))}
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg px-4 py-2 text-sm outline-none"
              >
                <option>Running</option>
                <option>Upcoming</option>
                <option>Ended</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                Cancel
              </button>
              <button onClick={handleSave} className="px-4 py-2 text-sm rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movies;