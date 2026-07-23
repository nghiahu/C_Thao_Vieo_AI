import "./index.css";
import { loadFont as loadGoogleFont } from "@remotion/google-fonts/Montserrat";
import { MyComposition } from "./Composition";

// Load Google Font Montserrat with Vietnamese support
loadGoogleFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["vietnamese", "latin"],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
    </>
  );
};

