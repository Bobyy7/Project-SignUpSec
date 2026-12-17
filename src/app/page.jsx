import { Account } from "./components/Account";
import { Personal } from "./components/Personal";
import { Profile } from "./components/Profile";

export default function Home() {
  return (
    <div>
      <Account />
      <Personal />
      <Profile />
    </div>
  );
}
