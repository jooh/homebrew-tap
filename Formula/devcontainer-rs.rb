class DevcontainerRs < Formula
  desc "Native Rust foundation for devcontainer CLI"
  homepage "https://github.com/jooh/devcontainer-rs"
  version "0.1.6"
  license "MIT"

  on_macos do
    if Hardware::CPU.arm?
      url "https://github.com/jooh/devcontainer-rs/releases/download/devcontainer-v0.1.6/devcontainer-aarch64-apple-darwin.tar.gz"
      sha256 "53c63d9792535d3660abbe84b1697613c1fb12a1669fd4366bf696d543dfba16"
    else
      url "https://github.com/jooh/devcontainer-rs/releases/download/devcontainer-v0.1.6/devcontainer-x86_64-apple-darwin.tar.gz"
      sha256 "f49961604f6f90b8469e480f634cbc616ebcecf106715d6c6b054a97aa3c2203"
    end
  end

  on_linux do
    if Hardware::CPU.arm?
      url "https://github.com/jooh/devcontainer-rs/releases/download/devcontainer-v0.1.6/devcontainer-aarch64-unknown-linux-gnu.tar.gz"
      sha256 "6769bae9c257824eff7fcaf731ce123a0fd28c9265199e45c3060dbd639ef49d"
    else
      url "https://github.com/jooh/devcontainer-rs/releases/download/devcontainer-v0.1.6/devcontainer-x86_64-unknown-linux-gnu.tar.gz"
      sha256 "5911382cb367d3390563e546b935a5278cf8d569835f377ddb1c4a73c6fae9b0"
    end
  end

  def install
    bin.install "devcontainer"
  end

  test do
    assert_match version.to_s, shell_output("#{bin}/devcontainer --version")
  end
end
