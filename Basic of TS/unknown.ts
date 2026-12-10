//! TO nie to samo co any!
// Unknonw wyamga recznego sprawdzenia czym jest nasze nieznane value i czy ma metode ktra chcemy wywolac
// Uzywamy tego jak nei weimy czym jest nasz paramter ale nie chcemy ANY bo wtedy dostaniemy runntime error ale z unkown musimy wiele sprawdzac sami
function process(value: unknown) {
  if (
    typeof value === "object" &&
    !!value &&
    "log" in value &&
    typeof value.log === "function"
  ) {
    value.log();
  }
}
