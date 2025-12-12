import Map from "../components/Map";
import Sidebar from "../components/Sidebar";
import User from "../components/User";
import Style from "./AppLayout.module.css";

export default function AppLayout() {
  return (
    <div className={Style.app}>
      <Sidebar />
      <User />
      <Map />
    </div>
  );
}
