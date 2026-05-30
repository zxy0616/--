const ADOPTION_TEMPLATES = [
  {
    id: "tpl_001",
    name: "阿强 / 24岁",
    job: "自由职业者",
    house: "租房（合租）",
    hasRoommate: true,
    statement: "我很喜欢猫！平时自己做设计基本都在家，我室友也表示可以接受。看中店里的三花小奶猫了，求通过！",
    isQualified: false,
    redFlagType: "roommate", // 漏洞：合租且流动性大，奶猫极易因室友矛盾被再次遗弃
    imageConfig: { bg: "bedroom", window: "has_mesh" } // 图片显示封窗了，但文字有隐患
  },
  {
    id: "tpl_002",
    name: "林女士 / 29岁",
    job: "外企白领",
    house: "自购商品房",
    hasRoommate: false,
    statement: "家里是一口人住，全屋都已经换了高强度的金刚砂窗网（附图）。预算充足，科学喂养，每年定期疫苗，可以接受随时线上回访。",
    isQualified: true,
    redFlagType: "none", // 完美领养人
    imageConfig: { bg: "balcony", window: "has_mesh" }
  },
  {
    id: "tpl_003",
    name: "小赵 / 19岁",
    job: "在校学生",
    house: "学校宿舍",
    hasRoommate: true,
    statement: "大四了课很少，全寝室的人都特别爱猫。我们保证轮流照顾它，宿舍阳台风景很好，经常开窗通风，绝对不会亏待小猫的！",
    isQualified: false,
    redFlagType: "window_and_dorm", // 漏洞：宿舍养猫违规 + 开窗通风未封网
    imageConfig: { bg: "dorm_balcony", window: "open_no_mesh" }
  }
];