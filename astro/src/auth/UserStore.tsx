import type { ExtendedUser } from "@server/models";
import { createSignal, onMount } from "solid-js";

const [user, setUser] = createSignal<ExtendedUser | null>();

export { user };

const UserStore = (props: { user: ExtendedUser | null }) => {
  onMount(() => setTimeout(() => setUser(props.user), 500));
};

export default UserStore;
