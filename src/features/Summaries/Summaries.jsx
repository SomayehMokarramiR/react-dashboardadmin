import { useEffect, useState } from 'react';
import { generateSummaries } from "../../Utils/home";
import SummaryCard from "./components/SummaryCard";
import { BASE_URL } from '../../data/constants';

export default function Summaries() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const resProducts = await fetch(`${BASE_URL}/api/products`);
        const productsData = await resProducts.json();
        setProducts(productsData);

        const resUsers = await fetch(`${BASE_URL}/api/users`);
        const usersData = await resUsers.json();
        setUsers(usersData);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    loadData();
  }, []);

  const summaries = generateSummaries({
    productsLength: products.length,
    usersLength: users.length,
    ticketsLength: 80,
    adminsLength: 3,
  });
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 lg:grid-cols-4 gap-5 mt-6">
      {summaries.map((summary) => (
        <SummaryCard key={summary.id} {...summary} />
      ))}
    </div>
  );
}
