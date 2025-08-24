import { Image, ImageSourcePropType, StyleSheet } from "react-native";

type ImageViewerProps = {
  imageSource: ImageSourcePropType;
}

export default function ImageViewer(props: ImageViewerProps) {
    const { imageSource } = props;
  return (
    <Image source={imageSource} style={styles.image} />
  );
}

const styles = StyleSheet.create({
    image: {
        width: 320,
        height: 440,
        borderRadius: 18,
    },
});
