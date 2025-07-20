import React from "react";
import { Dimensions } from "react-native";
import { PieChart } from "react-native-chart-kit";

type Props = {
  data: { name: string; value: number; color: string }[];
};

const screenWidth = Dimensions.get("window").width;

export default function PieChartComponent({ data = [] }: Props) {
  const chartData =
    data.length > 0
      ? data.map((d) => ({
          name: d.name,
          population: Number(d.value),
          color: d.color,
          legendFontColor: "#fff",
          legendFontSize: 14,
        }))
      : [
          {
            name: "Sem dados",
            population: 0,
            color: "#333",
            legendFontColor: "#999",
            legendFontSize: 14,
          },
        ];

  return (
    <PieChart
      data={chartData}
      width={screenWidth - 40}
      height={200}
      chartConfig={{
        backgroundColor: "#121212",
        backgroundGradientFrom: "#121212",
        backgroundGradientTo: "#121212",
        color: () => "#fff",
        labelColor: () => "#fff",
      }}
      accessor={"population"}
      backgroundColor={"transparent"}
      paddingLeft={"15"}
      absolute
    />
  );
}
