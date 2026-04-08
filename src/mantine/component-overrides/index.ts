import type { MantineThemeComponents } from "@mantine/core";

import { buttonOverride } from "./button";
import { cardOverride } from "./card";
import { checkboxOverride } from "./checkbox";
import {
  passwordInputOverride,
  textareaOverride,
  textInputOverride,
} from "./input";
import { menuOverride } from "./menu";
import { modalOverride } from "./modal";
import { multiSelectOverride, selectOverride } from "./select";
import { switchOverride } from "./switch";
import { tableOverride } from "./table";
import { tabsOverride } from "./tabs";

export function getComponentOverrides(): MantineThemeComponents {
  return {
    Button: buttonOverride,
    TextInput: textInputOverride,
    PasswordInput: passwordInputOverride,
    Textarea: textareaOverride,
    Card: cardOverride,
    Modal: modalOverride,
    Menu: menuOverride,
    Table: tableOverride,
    Tabs: tabsOverride,
    Select: selectOverride,
    MultiSelect: multiSelectOverride,
    Checkbox: checkboxOverride,
    Switch: switchOverride,
  };
}
