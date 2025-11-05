const formatDate = (dateInput: string | Date) => {
    const date = new Date(dateInput);
    return date.toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
      hour12: false,
    });
};

export { formatDate };