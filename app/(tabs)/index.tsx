import { PixelRatio, Text, useWindowDimensions, View } from "react-native";

export default function HomeScreen() {
  const { width, height, scale, fontScale } = useWindowDimensions();
  const pixelRatio = PixelRatio.get();

  const pxWidth = Math.round(width * pixelRatio);
  const pxHeight = Math.round(height * pixelRatio);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0B1220",
        padding: 20,
      }}
    >
      <Text
        style={{ color: "white", fontSize: 24, fontWeight: "700", marginBottom: 12 }}
      >
        Screen Size
      </Text>

      <Text style={{ color: "white", fontSize: 18, textAlign: "center", lineHeight: 28 }}>
        Width: {Math.round(width)} dp ({pxWidth} px){"\n"}
        Height: {Math.round(height)} dp ({pxHeight} px){"\n"}
        Pixel Ratio: {pixelRatio}{"\n"}
        Scale: {scale} | FontScale: {fontScale}
      </Text>
    </View>
  );
}
