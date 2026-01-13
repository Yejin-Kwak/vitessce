
cd /home/ng4812/hca_organoid_portal_react/vitessce-repo_cli/packages/main/prod && npm pack && cp hca-organoid-vitessce-1.0.0.tgz /home/ng4812/hca_organoid_portal_react/hca_organoid_portal_cli/vendor/
cd /home/ng4812/hca_organoid_portal_react/hca_organoid_portal_cli && rm -rf node_modules/.pnpm/@hca-organoid+vitessce* && pnpm install && pnpm build 2>&1 | tail -20


