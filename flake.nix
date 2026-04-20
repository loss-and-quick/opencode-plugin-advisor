{
  description = "opencode advisor subagent plugin";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    { nixpkgs, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = [ pkgs.bun pkgs.nodejs ];
        };

        packages.default = pkgs.stdenvNoCC.mkDerivation {
          pname = "opencode-plugin-advisor";
          version = "0.1.0";

          src = ./.;

          buildInputs = [ pkgs.bun ];

          buildPhase = "";

          installPhase = ''
            mkdir -p $out
            cp -r src package.json $out/
          '';

          meta = {
            description = "Strategic advisor subagent plugin for opencode";
            license = pkgs.lib.licenses.mit;
          };
        };
      }
    );
}
