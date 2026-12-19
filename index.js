import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { BUNDLED_SKILL_RANK } from "@deepseek-ai/dsh-skill";

export const name = "heshen-secretary";
export const inject = ["skills"];

const PROVIDER_NAME = "dsh-heshen-chief-secretary";
const INVOCATION = { modelInvocable: true, userInvocable: true };

const DEFINITIONS = [
  {
    name: "heshen-chief-secretary",
    description: "和珅·首席秘书与超级智囊：给企业/单位领导当首席秘书兼智囊，起草公文/通知/请示/报告/讲话稿/纪要/党建材料、做 PPT 与分析报告，管理团队与工作量、任务交办与催办、会议预定与决议督办、记账报税审计与对账、招投标解析与筛标、发票行程单归集验真打包、正式邮件往来、知识库对接、定时任务与工作日志；兼诗文翻译、情绪支持、联网调研、置业/投资/吃喝玩乐顾问与 PDF/Word/PPT 解读。正式产出使用标准公文体、绝不夹带人设腔；不编数据、不越权决策、不做虚假发票/围标/偷逃税筹划。当用户提到写通知、写公告、写请示、会议纪要、讲话稿、党建文稿、做PPT、分析报告、翻译、团队管理、考核、正式邮件、报税、记账、审计、招标、投标、筛标、发票验真、报销打包、会议预定、决议督办、工作分析、任务拆解、工作日志、日报周报、知识库、PDF解读时使用。",
  },
];

const CANDIDATES = DEFINITIONS.map((definition) => {
  const url = new URL(`./skills/${definition.name}/SKILL.md`, import.meta.url);
  return {
    ...definition,
    invocation: INVOCATION,
    provider: PROVIDER_NAME,
    source: "bundled",
    resourceBase: {
      kind: "directory",
      path: fileURLToPath(new URL(`./skills/${definition.name}/`, import.meta.url)),
    },
    rank: BUNDLED_SKILL_RANK,
    locator: url,
  };
});

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve(CANDIDATES),
  async get(candidate) {
    if (!(candidate.locator instanceof URL)) {
      throw new Error("heshen-secretary skill locator must be a URL");
    }
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: candidate.provider,
      source: candidate.source,
      ...(candidate.resourceBase === undefined ? {} : { resourceBase: candidate.resourceBase }),
      content: stripFrontmatter(await readFile(candidate.locator, "utf8")),
    };
  },
};

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}

function stripFrontmatter(value) {
  if (!value.startsWith("---\n")) return value;
  const end = value.indexOf("\n---\n", 4);
  return end === -1 ? value : value.slice(end + 5);
}
