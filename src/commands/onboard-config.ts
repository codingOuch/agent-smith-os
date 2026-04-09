import type { OpenClawConfig } from "../config/config.js";
import type { DmScope } from "../config/types.base.js";
import type { ToolProfileId } from "../config/types.tools.js";
import type { OnboardEdition } from "./onboard-types.js";

export const ONBOARDING_DEFAULT_DM_SCOPE: DmScope = "per-channel-peer";
export const ONBOARDING_DEFAULT_TOOLS_PROFILE: ToolProfileId = "coding";
export const ONBOARDING_DEFAULT_EDITION: OnboardEdition = "personal";

export const ONBOARDING_EDITION_DEFAULTS: Record<
  OnboardEdition,
  {
    dmScope: DmScope;
    toolsProfile: ToolProfileId;
  }
> = {
  personal: {
    dmScope: ONBOARDING_DEFAULT_DM_SCOPE,
    toolsProfile: ONBOARDING_DEFAULT_TOOLS_PROFILE,
  },
  employee: {
    dmScope: ONBOARDING_DEFAULT_DM_SCOPE,
    toolsProfile: ONBOARDING_DEFAULT_TOOLS_PROFILE,
  },
};

export function applyLocalSetupWorkspaceConfig(
  baseConfig: OpenClawConfig,
  workspaceDir: string,
  options?: { edition?: OnboardEdition },
): OpenClawConfig {
  const edition = options?.edition ?? ONBOARDING_DEFAULT_EDITION;
  const defaults = ONBOARDING_EDITION_DEFAULTS[edition];

  return {
    ...baseConfig,
    agents: {
      ...baseConfig.agents,
      defaults: {
        ...baseConfig.agents?.defaults,
        workspace: workspaceDir,
      },
    },
    gateway: {
      ...baseConfig.gateway,
      mode: "local",
    },
    session: {
      ...baseConfig.session,
      dmScope: baseConfig.session?.dmScope ?? defaults.dmScope,
    },
    tools: {
      ...baseConfig.tools,
      profile: baseConfig.tools?.profile ?? defaults.toolsProfile,
    },
  };
}
