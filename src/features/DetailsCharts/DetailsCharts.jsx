import { useEffect, useState } from "react";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { BASE_URL } from "../../data/constants";
import { generateChartData } from "../../Utils/home";
import CustomTooltip from "./components/CustomTooltip";



const DetailsCharts = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const resProducts = await fetch(`${BASE_URL}/api/products`);
        const productsData = await resProducts.json();
        setProducts(
          Array.isArray(productsData)
            ? productsData
            : productsData.products || []
        );
        const resUsers = await fetch(`${BASE_URL}/api/users`);
        const usersData = await resUsers.json();
        setUsers(Array.isArray(usersData) ? usersData : usersData.users || []);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    loadData();
  }, []);

  const data = generateChartData({
    // productsLength: Number(products?.length || 0),
    // usersLength: Number(users?.length || 0),
    productsLength: 100,
    usersLength: 46,
    adminsLength: 30,
    ticketsLength: 195,
  });

  return (
    <div className="p-5 space-y-10 bg-white border rounded-xl primary-border-color">
      <p className="text-lg">آمار کلی داشبورد</p>

      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} width={150} height={40}>
            <Bar dataKey="value" fill="#8884d8" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={CustomTooltip} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DetailsCharts;
