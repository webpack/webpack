import { Module, NormalModule } from "webpack";
import type {
	BuildInfo,
	BuildMeta,
	HtmlModuleBuildInfo,
	ModuleState,
	NormalModuleBuildInfo,
	NormalModuleState
} from "webpack";

declare const module: Module;
declare const normalModule: NormalModule;
const defaultInfo: BuildInfo | undefined = module.buildInfo;
const defaultMeta: BuildMeta | undefined = module.buildMeta;
const normalInfo: NormalModuleBuildInfo | undefined = normalModule.buildInfo;

type CustomModuleState = ModuleState & {
	buildInfo: BuildInfo & { sourceLabel?: string };
	buildMeta: BuildMeta & { processed?: boolean };
};
class CustomModule extends Module<CustomModuleState> {}
declare const customModule: CustomModule;
const label: string | undefined = customModule.buildInfo?.sourceLabel;
const processed: boolean | undefined = customModule.buildMeta?.processed;
// @ts-expect-error Specialized metadata rejects an unrelated value type.
const invalidProcessed: number | undefined = customModule.buildMeta?.processed;

type HtmlState = NormalModuleState & {
	buildInfo: HtmlModuleBuildInfo;
	buildMeta: BuildMeta & { documentTitle?: string };
};
class CustomHtmlModule extends NormalModule<HtmlState> {}
declare const htmlModule: CustomHtmlModule;
const entries: HtmlModuleBuildInfo["htmlEntries"] = htmlModule.buildInfo?.htmlEntries;
const title: string | undefined = htmlModule.buildMeta?.documentTitle;
const mergedField: number | undefined = htmlModule.buildInfo?.myField;
// @ts-expect-error HTML entries retain their type instead of the open index signature.
const invalidEntries: number | undefined = htmlModule.buildInfo?.htmlEntries;
// @ts-expect-error The second specialized property also retains its type.
const invalidTitle: boolean | undefined = htmlModule.buildMeta?.documentTitle;
