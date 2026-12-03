/* GN6 标签 / 分类 / 展开器 */

var GN6_TAGS=["retro","renwen","food","street","ancient-chinese","modern","craft","festival","snow","culture","feiyi","shougongyi","work","jieqing","minsu","sports","rural","ocean","nature","chuantong","neon","music","sci-fi","difang","dance","desert","minzu","shijing","animal","family","cyberpunk","silk-road","soviet","school","grassland","hongkong","art-deco","bauhaus","border","chinese-modern","chuanxi","city","cold-war","dali","dangxiang","dianxi","disco","egyptian","greek","hakka","hippie","huizhou","incan","island","jazz","jiangnan","jinshang","latin","liaojin","loulan","mayan","medieval","mediterranean","minnan","nanzhao","nomad","northeast","northwest","nuzhen","plateau","polar","post-apocalyptic","qidan","qiuci","renaissance","safari","scandinavian","shanbei","southwest","space","steampunk","tech","tropical","tubo","uyghur","viking","wabi-sabi","western","winter","xianbei","xiongnu","xixia","xiyu","y2k","ritual"];
var GN6_CATS=[["documentary-landscape","纪实 / 风光"],["period-historical","古风 / 历史"],["product-commercial","产品商业"],["cinematic-story","电影感 / 剧情"],["dance","舞蹈"],["fantasy-animation","奇幻 / 动画 CG"],["selfie-vlog","自拍 / Vlog"],["fashion-portrait","时尚人像"],["sports","体育、赛车"],["y2k-street","Y2K / 街景"],["soviet","苏联风"],["asmr","ASMR"]];
var GN6_ROWS=[];

/* GN6 渐进展开：行数据分块到达后由主脚本分批展开（展开逻辑与编码端逐字对应） */
var GN6_LOADER = (function(){
  var expanded = 0, complete = false, chunkIdx = 0, cache = null, pos = 0;
  function ensure(){
    while (cache === null || pos >= cache.length){
      if (chunkIdx >= GN6_ROWS.length) return false;
      cache = GN6_ROWS[chunkIdx].split(";");
      chunkIdx++; pos = 0;
    }
    return true;
  }
  function n(s){ return parseInt(s, 36); }
  function expandOne(){
    var j, f = cache[pos].split("|"); pos++;
    var h = f[0].split("."), tz = "";
    for (j = 0; j < h.length; j++){ if (j) tz += "·"; tz += GN6_TZPARTS[n(h[j])]; }
    var tg = f[2] === "" ? [] : f[2].split(".");
    for (j = 0; j < tg.length; j++) tg[j] = GN6_TAGS[n(tg[j])];
    var sg = f[3], text = "";
    for (j = 0; j + 3 <= sg.length; j += 3) text += GN6_FRAGS[n(sg.substr(j, 3))];
    var cat = GN6_CATS[n(f[1].charAt(0))];
    PROMPTS.push({
      id: "GN" + (5999241 + expanded), tz: tz, te: "", cat: cat[0], catz: cat[1],
      au: "Muse 组合生成", au_url: null, url: null, date: "2026-12-03",
      sec: 10, asp: f[1].charAt(1) === "1" ? "16:9" : "9:16", ref: false, lang: "Chinese",
      text: text, chars: text.length, tags: tg
    });
    expanded++;
  }
  return {
    total: 2000000,
    loaded: function(){ return expanded; },
    done: function(){ return complete && expanded >= 2000000; },
    setComplete: function(){ complete = true; },
    expandBatch: function(limit){
      var end = expanded + limit;
      while (expanded < end && ensure()) expandOne();
      return expanded;
    }
  };
})();
