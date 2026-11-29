# alacritty-theme-switch

`alacritty-theme-switch` is a CLI tool for switching color themes in the
[Alacritty](https://github.com/alacritty/alacritty) terminal emulator. It lets
you store multiple theme configurations and switch between them interactively or
programmatically.

![ats](https://github.com/user-attachments/assets/52307c79-d427-4aff-a6f2-8f6705b110da)

## Features

- **Interactive theme selection**
- **Download themes** directly from GitHub repositories
- **Automatic backups** of your configuration before each switch
- **Theme imports** that preserve settings in your main config
- **Cross-platform** support (Linux, macOS, Windows)

## Quick start

Install the tool:

```bash
# Via install script (Linux/macOS)
curl -fsSL https://raw.githubusercontent.com/tichopad/alacritty-theme-switch/refs/heads/main/install.sh | sh

# Via install script (Windows PowerShell)
irm https://raw.githubusercontent.com/tichopad/alacritty-theme-switch/refs/heads/main/install.ps1 | iex

# Via npm
npm install -g alacritty-theme-switch

# Via JSR (Deno)
deno install -g -A -n ats jsr:@tichopad/alacritty-theme-switch
```

Download themes from the official repository:

```bash
ats download-themes
```

Switch themes interactively:

```bash
ats
```

## Installation

### Via install script (Linux/macOS)

The easiest way to install on Linux or macOS is using the install script:

```bash
curl -fsSL https://raw.githubusercontent.com/tichopad/alacritty-theme-switch/refs/heads/main/install.sh | sh
```

This script will:

- Automatically detect your OS and CPU architecture
- Download the latest release binary for your platform
- Install it to `~/.local/bin/ats`
- Make it executable

After installation, you may need to add `~/.local/bin` to your PATH if it's not
already there:

```bash
export PATH="$HOME/.local/bin:$PATH"
```

### Via install script (Windows)

The easiest way to install on Windows is using the PowerShell install script:

```powershell
irm https://raw.githubusercontent.com/tichopad/alacritty-theme-switch/refs/heads/main/install.ps1 | iex
```

This script will:

- Automatically detect your CPU architecture (x86_64 only)
- Download the latest release binary for Windows
- Install it to `%LOCALAPPDATA%\Programs\ats\ats.exe`
- Add the installation directory to your user PATH

**Note:** You'll need to restart your terminal after installation for PATH
changes to take effect.

### Via npm

```bash
npm install -g alacritty-theme-switch
```

### Via JSR (Deno)

```bash
deno install -g -A -n ats jsr:@tichopad/alacritty-theme-switch
```

## How to use

### Download themes

The easiest way to get started is to download themes from a GitHub repository:

```bash
ats download-themes
```

This downloads all themes from the
[official Alacritty themes repository](https://github.com/alacritty/alacritty-theme)
to `~/.config/alacritty/themes` (or `%APPDATA%\alacritty\themes` on Windows).

**License notice:** When downloading themes, the repository's LICENSE file is
also downloaded to preserve proper attribution. The default repository
([alacritty/alacritty-theme](https://github.com/alacritty/alacritty-theme)) is
licensed under the Apache License 2.0. If you download from multiple
repositories, each license is saved separately to avoid conflicts.

Download from a custom repository:

```bash
ats download-themes --url https://github.com/user/custom-themes
```

Download to a custom directory:

```bash
ats download-themes --themes ~/my-themes
```

Download from a specific branch or tag:

```bash
ats download-themes --ref v1.0.0
```

### Switch themes interactively

Run `ats` to open an interactive theme selector:

```bash
ats
```

Use arrow keys or type to search, then press Enter to apply a theme. The
currently active theme is highlighted.

### Switch themes programmatically

Apply a specific theme without prompting:

```bash
ats --select monokai.toml
```

The `--select` option takes a filename relative to your themes directory.

### Troubleshooting: The selected theme doesn't change the colors

[Alacritty loads its main config after imported files](https://alacritty.org/config-alacritty.html#general),
so colors defined directly in `alacritty.toml` override the same colors in the
selected theme. The default CachyOS config, for example, defines
`[colors.primary]`, `[colors.normal]`, and `[colors.bright]` directly.

When you switch themes interactively or with `--select`, `ats` warns on stderr
if the main config overrides any of the selected theme's colors with different
values. The warning lists the settings that take precedence, such as
`colors.primary.background`. The theme import still succeeds and your local
color settings stay in place.

To let the theme supply those colors, back up your active `alacritty.toml`
(usually `~/.config/alacritty/alacritty.toml`), remove those sections and their
entries from the file, and run `ats` again. To keep the old palette as a
selectable theme, copy the sections to a separate `.toml` file in your themes
directory before removing them.

### Create custom themes

Create a TOML file in your themes directory (`~/.config/alacritty/themes` by
default):

```toml
# ~/.config/alacritty/themes/my-theme.toml

[colors.primary]
background = '#272822'
foreground = '#F8F8F2'

[colors.normal]
black   = '#272822'
red     = '#F92672'
green   = '#A6E22E'
yellow  = '#F4BF75'
blue    = '#66D9EF'
magenta = '#AE81FF'
cyan    = '#A1EFE4'
white   = '#F8F8F2'

[colors.bright]
black   = '#75715E'
red     = '#F92672'
green   = '#A6E22E'
yellow  = '#F4BF75'
blue    = '#66D9EF'
magenta = '#AE81FF'
cyan    = '#A1EFE4'
white   = '#F9F8F5'
```

Theme files can contain any valid Alacritty configuration options, not just
colors.

## Configuration

Customize paths and behavior with command-line options:

```
Options:
  -c, --config <path>    Path to Alacritty config file
                         (default: ~/.config/alacritty/alacritty.toml)
  -t, --themes <path>    Path to themes directory
                         (default: ~/.config/alacritty/themes)
  -b, --backup <path>    Path to backup file
                         (default: ~/.config/alacritty/alacritty.bak.toml)
  -s, --select <file>    Apply theme without prompting
  -h, --help             Show help
  -v, --version          Show version
```

On Windows, the default config directory is `%APPDATA%\alacritty` instead of
`~/.config/alacritty`.

### Examples

Use a custom config location:

```bash
ats --config ~/dotfiles/alacritty.toml
```

Use a custom themes directory:

```bash
ats --themes ~/my-alacritty-themes
```

## How it works

When you apply a theme, `alacritty-theme-switch`:

1. Creates a backup of your current Alacritty config
2. Removes existing imports of themes from your themes directory and appends the
   selected theme to `[general].import`, keeping other imports
3. Writes the updated config back to your main config file

**Note:** Rewriting the config removes comments due to TOML parsing limitations.

## Platform support

The tool works on Linux, macOS, and Windows. Default paths are
platform-specific:

- **Linux/macOS**: `~/.config/alacritty/`
- **Windows**: `%APPDATA%\alacritty\`

You can override defaults with command-line options on any platform.

## License

MIT
