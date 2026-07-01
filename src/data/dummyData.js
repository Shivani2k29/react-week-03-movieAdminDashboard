export const statsData = [
  { title: "Total Users", value: "12,430", icon: "Users", color: "bg-blue-500" },
  { title: "Tickets Sold", value: "8,210", icon: "Ticket", color: "bg-green-500" },
  { title: "Revenue", value: "₹4,52,000", icon: "IndianRupee", color: "bg-purple-500" },
  { title: "Active Movies", value: "34", icon: "Film", color: "bg-orange-500" },
];

export const moviesData = [
  { id: 1, title: "Pushpa 2", genre: "Action", tickets: 320, revenue: "₹64,000", status: "Running" },
  { id: 2, title: "Stree 3", genre: "Horror/Comedy", tickets: 210, revenue: "₹42,000", status: "Running" },
  { id: 3, title: "Kalki 2", genre: "Sci-Fi", tickets: 180, revenue: "₹36,000", status: "Upcoming" },
  { id: 4, title: "Animal 2", genre: "Action", tickets: 150, revenue: "₹30,000", status: "Upcoming" },
  { id: 5, title: "Jawan 2", genre: "Thriller", tickets: 400, revenue: "₹80,000", status: "Running" },
  { id: 6, title: "Dunki 2", genre: "Drama", tickets: 90, revenue: "₹18,000", status: "Ended" },
];

export const chartData = [
  { month: "Jan", revenue: 30000, tickets: 300 },
  { month: "Feb", revenue: 45000, tickets: 450 },
  { month: "Mar", revenue: 28000, tickets: 280 },
  { month: "Apr", revenue: 60000, tickets: 600 },
  { month: "May", revenue: 75000, tickets: 750 },
  { month: "Jun", revenue: 52000, tickets: 520 },
];

export const kanbanData = {
  pending: [
    { id: "1", title: "Pushpa 2 - Booking #101", user: "Rahul Sharma" },
    { id: "2", title: "Stree 3 - Booking #102", user: "Priya Mehta" },
  ],
  confirmed: [
    { id: "3", title: "Kalki 2 - Booking #103", user: "Amit Singh" },
    { id: "4", title: "Jawan 2 - Booking #104", user: "Sneha Patil" },
  ],
  cancelled: [
    { id: "5", title: "Dunki 2 - Booking #105", user: "Rohan Das" },
  ],
};

export const calendarEvents = [
  { title: "Pushpa 2 - Show 1", start: new Date(2026, 6, 1, 10, 0), end: new Date(2026, 6, 1, 13, 0) },
  { title: "Stree 3 - Show 1", start: new Date(2026, 6, 2, 14, 0), end: new Date(2026, 6, 2, 17, 0) },
  { title: "Kalki 2 - Premiere", start: new Date(2026, 6, 5, 18, 0), end: new Date(2026, 6, 5, 21, 0) },
  { title: "Jawan 2 - Show 2", start: new Date(2026, 6, 8, 11, 0), end: new Date(2026, 6, 8, 14, 0) },
];