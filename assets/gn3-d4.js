/* GN3 片段字典（续） */

/* GN3 渐进展开：行数据分块到达后由主脚本分批展开（展开逻辑与编码端逐字对应） */
var GN3_LOADER = (function(){
  var expanded = 0, complete = false, chunkIdx = 0, cache = null, pos = 0;
  function ensure(){
    while (cache === null || pos >= cache.length){
      if (chunkIdx >= GN3_ROWS.length) return false;
      cache = GN3_ROWS[chunkIdx].split(";");
      chunkIdx++; pos = 0;
    }
    return true;
  }
  function n(s){ return parseInt(s, 36); }
  function expandOne(){
    var j, f = cache[pos].split("|"); pos++;
    var h = f[0].split("."), tz = "";
    for (j = 0; j < h.length; j++){ if (j) tz += "·"; tz += GN3_TZPARTS[n(h[j])]; }
    var tg = f[2] === "" ? [] : f[2].split(".");
    for (j = 0; j < tg.length; j++) tg[j] = GN3_TAGS[n(tg[j])];
    var sg = f[3], text = "";
    for (j = 0; j + 3 <= sg.length; j += 3) text += GN3_FRAGS[n(sg.substr(j, 3))];
    var cat = GN3_CATS[n(f[1].charAt(0))];
    PROMPTS.push({
      id: "GN" + (215241 + expanded), tz: tz, te: "", cat: cat[0], catz: cat[1],
      au: "Muse 组合生成", au_url: null, url: null, date: "2026-12-01",
      sec: 10, asp: f[1].charAt(1) === "1" ? "16:9" : "9:16", ref: false, lang: "Chinese",
      text: text, chars: text.length, tags: tg
    });
    expanded++;
  }
  return {
    total: 1784000,
    loaded: function(){ return expanded; },
    done: function(){ return complete && expanded >= 1784000; },
    setComplete: function(){ complete = true; },
    expandBatch: function(limit){
      var end = expanded + limit;
      while (expanded < end && ensure()) expandOne();
      return expanded;
    }
  };
})();
