# Create Flag Compatibility Matrix

## Compatibility

| Flag | Works with normal create | Works with `--router-only` | Notes |
|---|---|---|---|
| `--framework` | yes | yes | Framework is still honored in both modes. |
| `--build-tool` | yes | yes | `vite` is the default; `rsbuild` supports React and Solid. |
| `--toolchain` | yes | yes | Toolchain selection remains available. |
| `--add-ons` | yes | compatible only | Requires explicit Router-only support; unsupported add-ons are rejected. |
| `--deployment` | yes | no | Ignored in router-only mode. |
| `--template` / `--starter` | yes | no | Ignored in router-only mode. |
| `--template-id` | yes | no | Ignored in router-only mode. |
| `--blank` | yes | yes | Omits starter UI, examples, Tailwind, devtools, and test tooling unless an explicit integration requires them. Cannot be combined with a template, `--examples`, or `--tailwind`. |
| `--tailwind` / `--no-tailwind` | deprecated/ignored | deprecated/ignored | Standard scaffolds enable Tailwind; use `--blank` for the supported minimal preset. |

With `--build-tool rsbuild`, both modes support toolchains and built-in
demo pages. Full Start projects also support one [deployment adapter](deployment-providers.md#rsbuild).
Templates and `--add-ons` are unavailable with Rsbuild.

## Recommended command construction order

1. Choose framework and build tool.
2. Choose mode (`--router-only` or full scaffold).
3. For full Start projects, you can skip deployment or choose an adapter supported by the build tool. With Vite, also resolve any template and add-ons.
4. Add the toolchain and use `-y` only after flags are final.

## Safe presets

```bash
# Full scaffold preset
npx @tanstack/cli create app --framework react --add-ons tanstack-query --deployment netlify -y

# Minimal Start preset
npx @tanstack/cli create app --blank --framework react --deployment cloudflare -y

# Router-only preset
npx @tanstack/cli create app --router-only --framework react --toolchain biome -y

# Rsbuild preset
npx @tanstack/cli create app --framework solid --build-tool rsbuild --deployment nitro --toolchain biome -y
```
