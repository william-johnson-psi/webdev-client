const { setCurrentUser } = useAccountContext();
const signup = async () => {
  const current = await client.signup(user);
  setCurrentUser(current);
  router.push("/account/profile");
};