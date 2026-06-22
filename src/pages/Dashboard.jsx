import { useEffect } from "react";
import { supabase } from "../services/supabase";

export default function Dashboard() {
  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    const { data, error } = await supabase
      .from("exams")
      .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);
  };

  return <h1>Dashboard</h1>;
}