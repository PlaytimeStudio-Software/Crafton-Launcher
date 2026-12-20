//! The AppImage runtime prepends its own mount directory to variables such as
//! `PATH`, `XDG_DATA_DIRS` and `LD_LIBRARY_PATH`. Host programs started from
//! inside it (`xdg-open`, Minecraft) then look up applications and libraries in
//! the bundle instead of the system, which makes folders open in the browser.

use std::ffi::OsString;
use std::os::unix::ffi::OsStrExt;

/// Environment changes that undo the AppImage runtime's additions, or `None`
/// when not running from an AppImage. `Some(value)` sets a variable, `None`
/// removes it.
pub fn host_env_overrides() -> Option<Vec<(OsString, Option<OsString>)>> {
    let appdir = std::env::var_os("APPDIR")?;
    let appdir = appdir.as_bytes();

    let mut overrides = vec![(OsString::from("APPIMAGE"), None)];

    for (key, value) in std::env::vars_os() {
        let bytes = value.as_bytes();
        if !bytes.windows(appdir.len()).any(|w| w == appdir) {
            continue;
        }

        let kept: Vec<&[u8]> = bytes
            .split(|&b| b == b':')
            .filter(|entry| !entry.is_empty() && !entry.starts_with(appdir))
            .collect();

        let replacement = (!kept.is_empty()).then(|| {
            OsString::from(std::ffi::OsStr::from_bytes(&kept.join(&b':')))
        });
        overrides.push((key, replacement));
    }

    Some(overrides)
}
