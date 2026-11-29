import { assertEquals } from "@std/assert";
import { unslugify } from "../../src/utils/string-utils.ts";
import { getOverriddenColorPaths } from "../../src/utils/theme-utils.ts";
import { isToml } from "../../src/utils/toml-utils.ts";

Deno.test("getOverriddenColorPaths: reports only conflicting color settings", () => {
  const config = {
    colors: {
      primary: { background: "#111111", foreground: "#eeeeee" },
      normal: { red: "#aa0000", blue: "#0000aa" },
      bright: { red: "#ff0000" },
      search: { matches: { background: "#333333" } },
    },
    window: { opacity: 0.9 },
  };
  const theme = {
    colors: {
      primary: { background: "#222222", foreground: "#eeeeee" },
      normal: { red: "#bb0000", green: "#00bb00" },
      bright: { red: "#dd0000" },
      search: { matches: { background: "#444444" } },
    },
    window: { opacity: 0.8 },
  };

  assertEquals(getOverriddenColorPaths(config, theme), [
    "colors.bright.red",
    "colors.normal.red",
    "colors.primary.background",
    "colors.search.matches.background",
  ]);
});

Deno.test("getOverriddenColorPaths: ignores missing colors and merged arrays", () => {
  const config = {
    colors: { indexed_colors: [{ index: 16, color: "#111111" }] },
  };
  const theme = {
    colors: { indexed_colors: [{ index: 16, color: "#222222" }] },
  };
  assertEquals(getOverriddenColorPaths({}, theme), []);
  assertEquals(getOverriddenColorPaths(config, {}), []);
  assertEquals(getOverriddenColorPaths(config, theme), []);
});

Deno.test("unslugify: basic underscore replacement", () => {
  assertEquals(unslugify("monokai_pro.toml"), "Monokai Pro");
});

Deno.test("unslugify: basic dash replacement", () => {
  assertEquals(unslugify("one-dark.toml"), "One Dark");
});

Deno.test("unslugify: mixed separators", () => {
  assertEquals(
    unslugify("theme_with-mixed_separators.toml"),
    "Theme With Mixed Separators",
  );
});

Deno.test("unslugify: numbers in filename", () => {
  assertEquals(
    unslugify("theme-with-numbers-123.toml"),
    "Theme With Numbers 123",
  );
});

Deno.test("unslugify: single word", () => {
  assertEquals(unslugify("simple.toml"), "Simple");
});

Deno.test("unslugify: uppercase preservation", () => {
  assertEquals(unslugify("UPPERCASE_THEME.toml"), "UPPERCASE THEME");
});

Deno.test("unslugify: mixed case", () => {
  assertEquals(unslugify("MixedCase_Theme.toml"), "MixedCase Theme");
});

Deno.test("unslugify: special characters removal", () => {
  assertEquals(
    unslugify("theme@with#special$chars.toml"),
    "Theme With Special Chars",
  );
});

Deno.test("unslugify: multiple consecutive separators", () => {
  assertEquals(
    unslugify("theme___with---multiple____separators.toml"),
    "Theme With Multiple Separators",
  );
});

Deno.test("unslugify: leading and trailing separators", () => {
  assertEquals(unslugify("_-theme-name-_.toml"), "Theme Name");
});

Deno.test("unslugify: empty filename", () => {
  assertEquals(unslugify(".toml"), "");
});

Deno.test("unslugify: only separators", () => {
  assertEquals(unslugify("___---.toml"), "");
});

Deno.test("unslugify: alphanumeric only", () => {
  assertEquals(unslugify("theme123abc.toml"), "Theme123abc");
});

Deno.test("unslugify: complex real-world example", () => {
  assertEquals(
    unslugify("dracula_pro_van_helsing.toml"),
    "Dracula Pro Van Helsing",
  );
});

Deno.test("unslugify: another complex example", () => {
  assertEquals(
    unslugify("gruvbox-material-dark-hard.toml"),
    "Gruvbox Material Dark Hard",
  );
});

Deno.test("unslugify: Roman numeral II", () => {
  assertEquals(unslugify("moonlight_ii_vscode.toml"), "Moonlight II Vscode");
});

Deno.test("unslugify: Roman numeral I", () => {
  assertEquals(unslugify("theme_i.toml"), "Theme I");
});

Deno.test("unslugify: Roman numeral III", () => {
  assertEquals(unslugify("version_iii_dark.toml"), "Version III Dark");
});

Deno.test("unslugify: Roman numeral IV", () => {
  assertEquals(unslugify("theme_iv.toml"), "Theme IV");
});

Deno.test("unslugify: Roman numeral V", () => {
  assertEquals(unslugify("theme_v_pro.toml"), "Theme V Pro");
});

Deno.test("unslugify: Roman numeral VI", () => {
  assertEquals(unslugify("theme_vi.toml"), "Theme VI");
});

Deno.test("unslugify: Roman numeral VII", () => {
  assertEquals(unslugify("theme_vii.toml"), "Theme VII");
});

Deno.test("unslugify: Roman numeral VIII", () => {
  assertEquals(unslugify("theme_viii.toml"), "Theme VIII");
});

Deno.test("unslugify: Roman numeral IX", () => {
  assertEquals(unslugify("theme_ix.toml"), "Theme IX");
});

Deno.test("unslugify: Roman numeral X", () => {
  assertEquals(unslugify("theme_x.toml"), "Theme X");
});

Deno.test("unslugify: multiple Roman numerals", () => {
  assertEquals(unslugify("theme_ii_v_edition.toml"), "Theme II V Edition");
});

Deno.test("unslugify: Roman numeral with mixed case input", () => {
  assertEquals(unslugify("moonlight_II_vscode.toml"), "Moonlight II Vscode");
});

Deno.test("unslugify: word 'i' as Roman numeral", () => {
  assertEquals(unslugify("i_am_theme.toml"), "I Am Theme");
});

Deno.test("unslugify: non-Roman numeral words unchanged", () => {
  assertEquals(unslugify("invisible_theme.toml"), "Invisible Theme");
});

Deno.test("isToml: valid TOML file", () => {
  assertEquals(isToml("theme.toml"), true);
});

Deno.test("isToml: TOML with path", () => {
  assertEquals(isToml("/path/to/theme.toml"), true);
});

Deno.test("isToml: YAML file", () => {
  assertEquals(isToml("config.yaml"), false);
});

Deno.test("isToml: JSON file", () => {
  assertEquals(isToml("data.json"), false);
});

Deno.test("isToml: text file", () => {
  assertEquals(isToml("file.txt"), false);
});

Deno.test("isToml: no extension", () => {
  assertEquals(isToml("no-extension"), false);
});

Deno.test("isToml: empty string", () => {
  assertEquals(isToml(""), false);
});

Deno.test("isToml: only extension", () => {
  assertEquals(isToml(".toml"), true);
});

Deno.test("isToml: multiple dots", () => {
  assertEquals(isToml("file.backup.toml"), true);
});

Deno.test("isToml: case sensitivity", () => {
  assertEquals(isToml("file.TOML"), false);
  assertEquals(isToml("file.Toml"), false);
});

Deno.test("isToml: TOML in middle of filename", () => {
  assertEquals(isToml("toml-file.txt"), false);
});

Deno.test("isToml: complex path with TOML extension", () => {
  assertEquals(
    isToml("/home/user/.config/alacritty/themes/monokai-pro.toml"),
    true,
  );
});

Deno.test("isToml: Windows path with TOML extension", () => {
  assertEquals(isToml("C:\\Users\\user\\themes\\theme.toml"), true);
});

Deno.test("isToml: relative path with TOML extension", () => {
  assertEquals(isToml("./themes/theme.toml"), true);
  assertEquals(isToml("../themes/theme.toml"), true);
});
