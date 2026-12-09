import "styled-components";
import type { Theme } from "./design/axolotl";

declare module "styled-components" {
  export interface DefaultTheme extends Theme {}
}
