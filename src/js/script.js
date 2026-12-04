const summaries = document.querySelectorAll(".accordeon summary");

summaries.forEach((summary) => {
  summary.addEventListener("click", () => {
    const detailsClique = summary.closest("details");

    document.querySelectorAll(".accordeon details").forEach((det) => {
      if (det !== detailsClique) {
        det.open = false;
      }
    });
  });
});

