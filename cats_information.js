const STRAY_CAT_POOL = {
  breeds: ["橘猫", "狸花猫", "三花猫", "奶牛猫", "纯黑猫", "纯白猫", "暹罗猫", "玳瑁猫", "浅色狸花"],
  personalities: [
    { type: "friendly", name: "亲人", baseBond: 50, captureDifficulty: "low" },
    { type: "wary", name: "警惕", baseBond: 15, captureDifficulty: "medium" },
    { type: "aggressive", name: "凶悍", baseBond: 0, captureDifficulty: "high" }
  ],
  survivalSkills: [15, 30, 45, 75, 95] // 15代表濒死高危（如奶猫），95代表野外生存大师（如成年大狸花）
};