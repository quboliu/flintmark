import assert from "node:assert/strict";

const releases = {
  vscode: {
    version: "1.144.0",
    // Microsoft Update API, /api/versions/1.144.0/<target>/stable.
    sha256: {
      "linux-x64": "17b72a7e6f40a5b5dce9850f10eea13ce734a63052b67fa021cc01e715ad4cf1",
      "linux-arm64": "c1758f2144c68b295fb2a3543e93bc03ab99f8ea715cfd0560377092aba0f198",
      "win32-x64": "055722269e3c9531af0c50a8b757c14e8062a0d02fc973b038863d9732c567ea",
      "win32-arm64": "ec858e98192efd763a5f620180b511202540a0b491f8c629af5233d2d2bb71f5",
      "darwin-arm64": "cf2a21dbcb23c4213b91243e3cdd37197e9169f905652587113f16329fc92b87",
    },
  },
  vscodium: {
    version: "1.143.17232",
    // GitHub release asset digests for the archives named below.
    sha256: {
      "linux-x64": "ca1895aa040bd91a09c709d79eac7862d8c1aa0237fdc25b503deeb8bcd87efd",
      "linux-arm64": "9f270ae242561812acd02be9cf5c13c848da359b356327adfe44b815a9532309",
      "win32-x64": "a1090868af8ac0ac04c22d79fdd02246fa115a78daf38a741d8db06df1753c1d",
      "win32-arm64": "fa90eb32767212403885e01aa1b8b872ed786fa000e6ef96570f95ffbc8bb3eb",
      "darwin-arm64": "ade8f5e0ebf47e5ea9e2478844f150c68e43def192b6f8be05d0329d25ec0917",
    },
  },
  cursor: {
    version: "3.27.22",
    commit: "b1aa50cb6db84fd3e8c808259cb172ea73425c1f",
    // Computed from the exact downloads.cursor.com assets below.
    sha256: {
      "linux-x64": "863a9dd15ca5fe84dd2f8e74fe2e926e8b438692f202277a89dd0ec3d928bf98",
      "linux-arm64": "043270609946c537b9787c39b0117214169844ba608afc771e0785ce9476a67e",
      "win32-x64": "54e5562afb2d0a37f84cc77728294dedc2215022b33ae6901d6c360d1ee5eeea",
      "win32-arm64": "b0870381e71c98768cb6f90a4ea0db783b9a8cf433be56fd6fa81aec5f25aec9",
      "darwin-arm64": "fd9288d67f17d8510d19b9aa3daf8204c636377f3748273bc0fbdd38d6919580",
    },
  },
};

export function editorArchive(editor, platform, arch) {
  const release = releases[editor];
  const sha256 = release?.sha256?.[`${platform}-${arch}`];
  assert(sha256, `No editor archive pin for ${editor}/${platform}-${arch}`);
  const { version } = release;

  if (editor === "vscode") {
    const target = platform === "win32" ? `${platform}-${arch}-archive` : `${platform}-${arch}`;
    const url = `https://update.code.visualstudio.com/${version}/${target}/stable`;
    return { version, sha256, url, extension: platform === "linux" ? "tar.gz" : "zip" };
  }
  if (editor === "vscodium") {
    const extension = platform === "linux" ? "tar.gz" : "zip";
    const url = `https://github.com/VSCodium/vscodium/releases/download/${version}/VSCodium-${platform}-${arch}-${version}.${extension}`;
    return { version, sha256, url, extension };
  }

  const base = `https://downloads.cursor.com/production/${release.commit}/${platform}/${arch}`;
  if (platform === "linux") {
    const debArch = arch === "x64" ? "amd64" : "arm64";
    return { version, sha256, url: `${base}/deb/${debArch}/deb/cursor_${version}_${debArch}.deb`, extension: "deb" };
  }
  if (platform === "darwin") {
    return { version, sha256, url: `${base}/Cursor-darwin-${arch}.dmg`, extension: "dmg" };
  }
  return { version, sha256, url: `${base}/user-setup/CursorUserSetup-${arch}-${version}.exe`, extension: "exe" };
}
