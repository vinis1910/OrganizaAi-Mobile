import React from "react";
import { Dimensions } from "react-native";
import { BarChart as RNBarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type Props = {
  data: {
    labels: string[];
    datasets: { data: number[] }[];
  };
};

export default function BarChart({ data }: Props) {
  return (
    <RNBarChart
      data={data}
      width={screenWidth - 40}
      height={200}
      chartConfig={{
        backgroundColor: "#121212",
        backgroundGradientFrom: "#121212",
        backgroundGradientTo: "#121212",
        decimalPlaces: 2,
        color: () => `rgba(255, 163, 102, 1)`,
        labelColor: () => "#fff",
        barPercentage: 0.8,
        style: { borderRadius: 16 },
        propsForBackgroundLines: {
          stroke: "#444",
          strokeDasharray: "4",
        },
      }}
      style={{
        marginVertical: 8,
        borderRadius: 16,
        alignSelf: "center",
      }}
      yAxisLabel="R$ "
      yAxisSuffix=""
      fromZero
      showValuesOnTopOfBars
    />
  );
}
