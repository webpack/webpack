## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,53|48,49|53,54]" attr[55,64|66,87|65,66|87,88]" open[40,90|41,45|88,89]/ attr[96,97|99,103|98,99|103,104]" attr[105,114|116,138|115,116|138,139]" open[90,141|91,95|139,140]/ attr[147,148|150,154|149,150|154,155]" attr[156,165|167,184|166,167|184,185]" open[141,187|142,146|185,186]/ attr[193,194|196,200|195,196|200,201]" attr[202,211|213,230|212,213|230,231]" open[187,233|188,192|231,232]/ attr[239,240|242,246|241,242|246,247]" attr[248,257|259,294|258,259|294,295]" open[233,297|234,238|295,296]/ attr[303,304|306,310|305,306|310,311]" attr[312,321|323,349|322,323|349,350]" open[297,352|298,302|350,351]/ attr[358,359|361,365|360,361|365,366]" attr[367,376|378,397|377,378|397,398]" open[352,400|353,357|398,399]/ attr[406,407|409,413|408,409|413,414]" attr[415,424|426,453|425,426|453,454]" open[400,456|401,405|454,455]/ attr[462,463|465,469|464,465|469,470]" attr[471,480|482,509|481,482|509,510]" open[456,512|457,461|510,511]/ attr[518,519|521,525|520,521|525,526]" attr[527,536|538,557|537,538|557,558]" open[512,560|513,517|558,559]/ attr[566,567|569,573|568,569|573,574]" attr[575,584|586,609|585,586|609,610]" open[560,612|561,565|610,611]/ close[612,618|614,617] end=618
```

## parses: tree

```
Document[0,618]
  childNodes: Element[0,618] name="svg" name[1,4] content[40,612] startTag[0,40] endTag[612,618]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,90] name="path" selfClosing name[41,45] content[90,90] startTag[40,90]
      attributes[0]: Attribute[46,54] name="d" value="M0 0" name[46,47] value[49,53]
      attributes[1]: Attribute[55,88] name="transform" value="translate(0) scale(1)" name[55,64] value[66,87]
    childNodes[1]: Element[90,141] name="path" selfClosing name[91,95] content[141,141] startTag[90,141]
      attributes[0]: Attribute[96,104] name="d" value="M0 0" name[96,97] value[99,103]
      attributes[1]: Attribute[105,139] name="transform" value="rotate(0) translate(0)" name[105,114] value[116,138]
    childNodes[2]: Element[141,187] name="path" selfClosing name[142,146] content[187,187] startTag[141,187]
      attributes[0]: Attribute[147,155] name="d" value="M0 0" name[147,148] value[150,154]
      attributes[1]: Attribute[156,185] name="transform" value="scale(2) scale(4)" name[156,165] value[167,184]
    childNodes[3]: Element[187,233] name="path" selfClosing name[188,192] content[233,233] startTag[187,233]
      attributes[0]: Attribute[193,201] name="d" value="M0 0" name[193,194] value[196,200]
      attributes[1]: Attribute[202,231] name="transform" value="scale(3) scale(3)" name[202,211] value[213,230]
    childNodes[4]: Element[233,297] name="path" selfClosing name[234,238] content[297,297] startTag[233,297]
      attributes[0]: Attribute[239,247] name="d" value="M0 0" name[239,240] value[242,246]
      attributes[1]: Attribute[248,295] name="transform" value="translate(600000) translate(600000)" name[248,257] value[259,294]
    childNodes[5]: Element[297,352] name="path" selfClosing name[298,302] content[352,352] startTag[297,352]
      attributes[0]: Attribute[303,311] name="d" value="M0 0" name[303,304] value[306,310]
      attributes[1]: Attribute[312,350] name="transform" value="translate(1) translate(-1)" name[312,321] value[323,349]
    childNodes[6]: Element[352,400] name="path" selfClosing name[353,357] content[400,400] startTag[352,400]
      attributes[0]: Attribute[358,366] name="d" value="M0 0" name[358,359] value[361,365]
      attributes[1]: Attribute[367,398] name="transform" value="scale(2) scale(0.5)" name[367,376] value[378,397]
    childNodes[7]: Element[400,456] name="path" selfClosing name[401,405] content[456,456] startTag[400,456]
      attributes[0]: Attribute[406,414] name="d" value="M0 0" name[406,407] value[409,413]
      attributes[1]: Attribute[415,454] name="transform" value="translate(1 2) translate(3)" name[415,424] value[426,453]
    childNodes[8]: Element[456,512] name="path" selfClosing name[457,461] content[512,512] startTag[456,512]
      attributes[0]: Attribute[462,470] name="d" value="M0 0" name[462,463] value[465,469]
      attributes[1]: Attribute[471,510] name="transform" value="translate(1) translate(2 3)" name[471,480] value[482,509]
    childNodes[9]: Element[512,560] name="path" selfClosing name[513,517] content[560,560] startTag[512,560]
      attributes[0]: Attribute[518,526] name="d" value="M0 0" name[518,519] value[521,525]
      attributes[1]: Attribute[527,558] name="transform" value="scale(2) scale(2 4)" name[527,536] value[538,557]
    childNodes[10]: Element[560,612] name="path" selfClosing name[561,565] content[612,612] startTag[560,612]
      attributes[0]: Attribute[566,574] name="d" value="M0 0" name[566,567] value[569,573]
      attributes[1]: Attribute[575,610] name="transform" value="scale(1024) scale(1024)" name[575,584] value[586,609]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" transform="translate(0) scale(1)"/><path d="M0 0" transform="rotate(0) translate(0)"/><path d="M0 0" transform="scale(2) scale(4)"/><path d="M0 0" transform="scale(3) scale(3)"/><path d="M0 0" transform="translate(600000) translate(600000)"/><path d="M0 0" transform="translate(1) translate(-1)"/><path d="M0 0" transform="scale(2) scale(0.5)"/><path d="M0 0" transform="translate(1 2) translate(3)"/><path d="M0 0" transform="translate(1) translate(2 3)"/><path d="M0 0" transform="scale(2) scale(2 4)"/><path d="M0 0" transform="scale(1024) scale(1024)"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" transform="scale(1)"/><path d="M0 0" transform="rotate(0)"/><path d="M0 0" transform="scale(8)"/><path d="M0 0" transform="scale(3) scale(3)"/><path d="M0 0" transform="translate(600000) translate(600000)"/><path d="M0 0" transform="translate(0)"/><path d="M0 0" transform="scale(1)"/><path d="M0 0" transform="translate(4 2)"/><path d="M0 0" transform="translate(3 3)"/><path d="M0 0" transform="scale(4 8)"/><path d="M0 0" transform="scale(1024) scale(1024)"/></svg>
```
