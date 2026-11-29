import { Header } from "@/features/admin";
import { Drawer } from "expo-router/drawer";

export default function PublicLayout() {
  return (
    <Drawer screenOptions={{ header: (props) => <Header {...props} /> }}>
      <Drawer.Screen name="index" options={{ drawerLabel: "Home" }} />
      <Drawer.Screen name="skill" options={{ drawerLabel: "Skill" }} />
      <Drawer.Screen name="work" options={{ drawerLabel: "Work" }} />
      <Drawer.Screen
        name="experience"
        options={{ drawerLabel: "Experience" }}
      />
      <Drawer.Screen name="contact" options={{ drawerLabel: "Contact" }} />
      <Drawer.Screen name="about" options={{ drawerLabel: "About" }} />
    </Drawer>
  );
}
