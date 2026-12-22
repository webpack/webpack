## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,58|48,49|58,59]" attr[60,66|68,71|67,68|71,72]" attr[73,85|87,88|86,87|88,89]" attr[90,105|107,117|106,107|117,118]" attr[119,131|133,137|132,133|137,138]" attr[139,149|151,155|150,151|155,156]" attr[157,167|169,173|168,169|173,174]" attr[175,191|193,197|192,193|197,198]" attr[199,203|205,209|204,205|209,210]" open[40,212|41,45|210,211]/ attr[218,219|221,231|220,221|231,232]" attr[233,239|241,244|240,241|244,245]" attr[246,258|260,261|259,260|261,262]" attr[263,278|280,290|279,280|290,291]" attr[292,304|306,310|305,306|310,311]" attr[312,322|324,328|323,324|328,329]" attr[330,340|342,346|341,342|346,347]" attr[348,364|366,370|365,366|370,371]" attr[372,376|378,382|377,378|382,383]" open[212,385|213,217|383,384]/ attr[391,392|394,405|393,394|405,406]" attr[407,413|415,418|414,415|418,419]" attr[420,432|434,435|433,434|435,436]" attr[437,452|454,464|453,454|464,465]" attr[466,478|480,484|479,480|484,485]" attr[486,496|498,502|497,498|502,503]" attr[504,514|516,520|515,516|520,521]" attr[522,538|540,544|539,540|544,545]" attr[546,550|552,556|551,552|556,557]" open[385,559|386,390|557,558]/ close[559,565|561,564] end=565
```

## parses: tree

```
Document[0,565]
  childNodes: Element[0,565] name="svg" name[1,4] content[40,559] startTag[0,40] endTag[559,565]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,212] name="path" selfClosing name[41,45] content[212,212] startTag[40,212]
      attributes[0]: Attribute[46,59] name="d" value="M0 0L10 0" name[46,47] value[49,58]
      attributes[1]: Attribute[60,72] name="stroke" value="red" name[60,66] value[68,71]
      attributes[2]: Attribute[73,89] name="stroke-width" value="1" name[73,85] value[87,88]
      attributes[3]: Attribute[90,118] name="shape-rendering" value="crispEdges" name[90,105] value[107,117]
      attributes[4]: Attribute[119,138] name="marker-start" value="none" name[119,131] value[133,137]
      attributes[5]: Attribute[139,156] name="marker-mid" value="none" name[139,149] value[151,155]
      attributes[6]: Attribute[157,174] name="marker-end" value="none" name[157,167] value[169,173]
      attributes[7]: Attribute[175,198] name="stroke-dasharray" value="none" name[175,191] value[193,197]
      attributes[8]: Attribute[199,210] name="fill" value="none" name[199,203] value[205,209]
    childNodes[1]: Element[212,385] name="path" selfClosing name[213,217] content[385,385] startTag[212,385]
      attributes[0]: Attribute[218,232] name="d" value="M20 0L30 0" name[218,219] value[221,231]
      attributes[1]: Attribute[233,245] name="stroke" value="red" name[233,239] value[241,244]
      attributes[2]: Attribute[246,262] name="stroke-width" value="1" name[246,258] value[260,261]
      attributes[3]: Attribute[263,291] name="shape-rendering" value="crispEdges" name[263,278] value[280,290]
      attributes[4]: Attribute[292,311] name="marker-start" value="none" name[292,304] value[306,310]
      attributes[5]: Attribute[312,329] name="marker-mid" value="none" name[312,322] value[324,328]
      attributes[6]: Attribute[330,347] name="marker-end" value="none" name[330,340] value[342,346]
      attributes[7]: Attribute[348,371] name="stroke-dasharray" value="none" name[348,364] value[366,370]
      attributes[8]: Attribute[372,383] name="fill" value="none" name[372,376] value[378,382]
    childNodes[2]: Element[385,559] name="path" selfClosing name[386,390] content[559,559] startTag[385,559]
      attributes[0]: Attribute[391,406] name="d" value="M0.1 5L10 5" name[391,392] value[394,405]
      attributes[1]: Attribute[407,419] name="stroke" value="red" name[407,413] value[415,418]
      attributes[2]: Attribute[420,436] name="stroke-width" value="1" name[420,432] value[434,435]
      attributes[3]: Attribute[437,465] name="shape-rendering" value="crispEdges" name[437,452] value[454,464]
      attributes[4]: Attribute[466,485] name="marker-start" value="none" name[466,478] value[480,484]
      attributes[5]: Attribute[486,503] name="marker-mid" value="none" name[486,496] value[498,502]
      attributes[6]: Attribute[504,521] name="marker-end" value="none" name[504,514] value[516,520]
      attributes[7]: Attribute[522,545] name="stroke-dasharray" value="none" name[522,538] value[540,544]
      attributes[8]: Attribute[546,557] name="fill" value="none" name[546,550] value[552,556]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path
  d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M20 0L30 0" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/><path
  d="M0.1 5L10 5" stroke="red" stroke-width="1" shape-rendering="crispEdges"
  marker-start="none" marker-mid="none" marker-end="none"
  stroke-dasharray="none" fill="none"
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M20 0L30 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0.1 5L10 5" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M20 0L30 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0.1 5L10 5" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```

## prints {"mode":"minify","mergeSvgPaths":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0M20 0L30 0" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/><path d="M0.1 5L10 5" stroke="red" stroke-width="1" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none" stroke-dasharray="none" fill="none"/></svg>
```
