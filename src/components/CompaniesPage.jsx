import React, { useEffect, useState } from "react";
import Company from "./Company";

const CompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchField, setSearchField] = useState("companyName");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 10;

  useEffect(() => {
    fetch("/mock-data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch JSON");
        return res.json();
      })
      .then((data) => setCompanies(data))
      .catch((err) => console.error(err));

    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const filteredCompanies = Array.isArray(companies)
    ? companies.filter((company) => {
        const term = searchTerm.toLowerCase();
        switch (searchField) {
          case "companyName":
            return company.companyName?.toLowerCase().includes(term);
          case "location":
            return company.location?.toLowerCase().includes(term);
          case "industry":
            return company.industry?.toLowerCase().includes(term);
          default:
            return true;
        }
      })
    : [];

  // Pagination logic
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCompanies = filteredCompanies.slice(
    indexOfFirstCard,
    indexOfLastCard
  );
  const totalPages = Math.ceil(filteredCompanies.length / cardsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const SkeletonCard = () => (
    <div className="w-64 h-36 p-5 bg-gray-200 dark:bg-gray-900 rounded-xl animate-pulse shadow-md"></div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black p-5 flex flex-wrap gap-6 justify-center items-start pt-40">
        {Array.from({ length: cardsPerPage }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black p-5 flex flex-col items-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-8 text-gray-900 dark:text-white text-center">
        Companies Directory
      </h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-10 w-full max-w-2xl">
        <select
          value={searchField}
          onChange={(e) => setSearchField(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="companyName">Company Name</option>
          <option value="location">Location</option>
          <option value="industry">Industry</option>
        </select>

        <input
          type="text"
          placeholder={`Search by ${searchField}...`}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      <div className="flex flex-wrap gap-6 justify-center w-full">
        {currentCompanies.length > 0 ? (
          currentCompanies.map((company, index) => (
            <Company key={index} company={company} />
          ))
        ) : (
          <p className="text-gray-700 dark:text-gray-300 mt-10 text-lg">
            No companies found.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap gap-2 mt-10 justify-center">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 hover:bg-blue-600 transition"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, idx) => (
            <button
              key={idx}
              onClick={() => handlePageChange(idx + 1)}
              className={`px-4 py-2 rounded transition ${
                currentPage === idx + 1
                  ? "bg-blue-700 text-white"
                  : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-400 dark:hover:bg-gray-600"
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 hover:bg-blue-600 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CompaniesPage;
