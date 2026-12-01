# Build resource adjustment

After a workstation memory interruption, web and docs are built sequentially through Turbo concurrency=1. Next worker count is1 and webpack runs in the build process. Local build uses NODE_OPTIONS=--max-old-space-size=1536. This changes resource use only. No test/lint/Storybook suite was enabled.
