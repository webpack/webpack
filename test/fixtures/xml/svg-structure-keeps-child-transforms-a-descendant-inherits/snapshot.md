## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,50|52,54|51,52|54,55]" open[40,56|41,42] attr[59,66|68,70|67,68|70,71]" attr[72,81|83,96|82,83|96,97]" open[56,98|57,58] attr[104,109|111,113|110,111|113,114]" attr[115,121|123,125|122,123|125,126]" attr[127,132|134,151|133,134|151,152]" open[98,154|99,103|152,153]/ close[154,158|156,157] attr[161,168|170,172|169,170|172,173]" attr[174,183|185,198|184,185|198,199]" open[158,200|159,160] attr[208,209|211,212|210,211|212,213]" open[200,215|201,207|213,214]/ close[215,219|217,218] close[219,223|221,222] text[223,224] attr[227,234|236,238|235,236|238,239]" open[224,240|225,226] attr[243,250|252,254|251,252|254,255]" attr[256,265|267,280|266,267|280,281]" open[240,282|241,242] attr[285,290|292,303|291,292|303,304]" open[282,305|283,284] attr[311,316|318,320|317,318|320,321]" attr[322,328|330,332|329,330|332,333]" open[305,335|306,310|333,334]/ close[335,339|337,338] close[339,343|341,342] attr[346,353|355,357|354,355|357,358]" attr[359,368|370,383|369,370|383,384]" open[343,385|344,345] attr[393,394|396,397|395,396|397,398]" open[385,400|386,392|398,399]/ close[400,404|402,403] close[404,408|406,407] text[408,409] attr[412,419|421,423|420,421|423,424]" open[409,425|410,411] attr[428,435|437,439|436,437|439,440]" attr[441,450|452,465|451,452|465,466]" open[425,467|426,427] attr[473,478|480,482|479,480|482,483]" attr[484,490|492,494|491,492|494,495]" attr[496,501|503,522|502,503|522,523]" open[467,525|468,472|523,524]/ close[525,529|527,528] attr[532,539|541,543|540,541|543,544]" attr[545,554|556,569|555,556|569,570]" open[529,571|530,531] attr[579,580|582,583|581,582|583,584]" open[571,586|572,578|584,585]/ close[586,590|588,589] close[590,594|592,593] text[594,595] attr[598,605|607,609|606,607|609,610]" open[595,611|596,597] attr[614,621|623,625|622,623|625,626]" attr[627,636|638,651|637,638|651,652]" open[611,653|612,613] attr[659,664|666,668|665,666|668,669]" attr[670,676|678,680|677,678|680,681]" attr[682,687|689,697|688,689|697,698]" open[653,700|654,658|698,699]/ close[700,704|702,703] attr[707,714|716,718|715,716|718,719]" attr[720,729|731,744|730,731|744,745]" open[704,746|705,706] attr[754,755|757,758|756,757|758,759]" open[746,761|747,753|759,760]/ close[761,765|763,764] close[765,769|767,768] text[769,770] close[770,776|772,775] text[776,777] end=777
```

## parses: tree

```
Document[0,777]
  childNodes: Element[0,776] name="svg" name[1,4] content[40,770] startTag[0,40] endTag[770,776]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,223] name="g" name[41,42] content[56,219] startTag[40,56] endTag[219,223]
      attributes: Attribute[43,55] name="opacity" value=".8" name[43,50] value[52,54]
      childNodes[0]: Element[56,158] name="g" name[57,58] content[98,154] startTag[56,98] endTag[154,158]
        attributes[0]: Attribute[59,71] name="opacity" value=".5" name[59,66] value[68,70]
        attributes[1]: Attribute[72,97] name="transform" value="translate(10)" name[72,81] value[83,96]
        childNodes: Element[98,154] name="rect" selfClosing name[99,103] content[154,154] startTag[98,154]
          attributes[0]: Attribute[104,114] name="width" value="10" name[104,109] value[111,113]
          attributes[1]: Attribute[115,126] name="height" value="10" name[115,121] value[123,125]
          attributes[2]: Attribute[127,152] name="style" value="transform:inherit" name[127,132] value[134,151]
      childNodes[1]: Element[158,219] name="g" name[159,160] content[200,215] startTag[158,200] endTag[215,219]
        attributes[0]: Attribute[161,173] name="opacity" value=".6" name[161,168] value[170,172]
        attributes[1]: Attribute[174,199] name="transform" value="translate(10)" name[174,183] value[185,198]
        childNodes: Element[200,215] name="circle" selfClosing name[201,207] content[215,215] startTag[200,215]
          attributes: Attribute[208,213] name="r" value="5" name[208,209] value[211,212]
    childNodes[1]: Text[223,224] value="\n"
    childNodes[2]: Element[224,408] name="g" name[225,226] content[240,404] startTag[224,240] endTag[404,408]
      attributes: Attribute[227,239] name="opacity" value=".8" name[227,234] value[236,238]
      childNodes[0]: Element[240,343] name="g" name[241,242] content[282,339] startTag[240,282] endTag[339,343]
        attributes[0]: Attribute[243,255] name="opacity" value=".5" name[243,250] value[252,254]
        attributes[1]: Attribute[256,281] name="transform" value="translate(10)" name[256,265] value[267,280]
        childNodes: Element[282,339] name="g" name[283,284] content[305,335] startTag[282,305] endTag[335,339]
          attributes: Attribute[285,304] name="style" value="all:inherit" name[285,290] value[292,303]
          childNodes: Element[305,335] name="rect" selfClosing name[306,310] content[335,335] startTag[305,335]
            attributes[0]: Attribute[311,321] name="width" value="10" name[311,316] value[318,320]
            attributes[1]: Attribute[322,333] name="height" value="10" name[322,328] value[330,332]
      childNodes[1]: Element[343,404] name="g" name[344,345] content[385,400] startTag[343,385] endTag[400,404]
        attributes[0]: Attribute[346,358] name="opacity" value=".6" name[346,353] value[355,357]
        attributes[1]: Attribute[359,384] name="transform" value="translate(10)" name[359,368] value[370,383]
        childNodes: Element[385,400] name="circle" selfClosing name[386,392] content[400,400] startTag[385,400]
          attributes: Attribute[393,398] name="r" value="5" name[393,394] value[396,397]
    childNodes[3]: Text[408,409] value="\n"
    childNodes[4]: Element[409,594] name="g" name[410,411] content[425,590] startTag[409,425] endTag[590,594]
      attributes: Attribute[412,424] name="opacity" value=".8" name[412,419] value[421,423]
      childNodes[0]: Element[425,529] name="g" name[426,427] content[467,525] startTag[425,467] endTag[525,529]
        attributes[0]: Attribute[428,440] name="opacity" value=".5" name[428,435] value[437,439]
        attributes[1]: Attribute[441,466] name="transform" value="translate(10)" name[441,450] value[452,465]
        childNodes: Element[467,525] name="rect" selfClosing name[468,472] content[525,525] startTag[467,525]
          attributes[0]: Attribute[473,483] name="width" value="10" name[473,478] value[480,482]
          attributes[1]: Attribute[484,495] name="height" value="10" name[484,490] value[492,494]
          attributes[2]: Attribute[496,523] name="style" value="tr\\61nsform:inherit" name[496,501] value[503,522]
      childNodes[1]: Element[529,590] name="g" name[530,531] content[571,586] startTag[529,571] endTag[586,590]
        attributes[0]: Attribute[532,544] name="opacity" value=".6" name[532,539] value[541,543]
        attributes[1]: Attribute[545,570] name="transform" value="translate(10)" name[545,554] value[556,569]
        childNodes: Element[571,586] name="circle" selfClosing name[572,578] content[586,586] startTag[571,586]
          attributes: Attribute[579,584] name="r" value="5" name[579,580] value[582,583]
    childNodes[5]: Text[594,595] value="\n"
    childNodes[6]: Element[595,769] name="g" name[596,597] content[611,765] startTag[595,611] endTag[765,769]
      attributes: Attribute[598,610] name="opacity" value=".8" name[598,605] value[607,609]
      childNodes[0]: Element[611,704] name="g" name[612,613] content[653,700] startTag[611,653] endTag[700,704]
        attributes[0]: Attribute[614,626] name="opacity" value=".5" name[614,621] value[623,625]
        attributes[1]: Attribute[627,652] name="transform" value="translate(10)" name[627,636] value[638,651]
        childNodes: Element[653,700] name="rect" selfClosing name[654,658] content[700,700] startTag[653,700]
          attributes[0]: Attribute[659,669] name="width" value="10" name[659,664] value[666,668]
          attributes[1]: Attribute[670,681] name="height" value="10" name[670,676] value[678,680]
          attributes[2]: Attribute[682,698] name="style" value="fill:red" name[682,687] value[689,697]
      childNodes[1]: Element[704,765] name="g" name[705,706] content[746,761] startTag[704,746] endTag[761,765]
        attributes[0]: Attribute[707,719] name="opacity" value=".6" name[707,714] value[716,718]
        attributes[1]: Attribute[720,745] name="transform" value="translate(10)" name[720,729] value[731,744]
        childNodes: Element[746,761] name="circle" selfClosing name[747,753] content[761,761] startTag[746,761]
          attributes: Attribute[754,759] name="r" value="5" name[754,755] value[757,758]
    childNodes[7]: Text[769,770] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="transform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><g style="all:inherit"><rect width="10" height="10"/></g></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="tr\61nsform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="fill:red"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="transform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g><g opacity=".8"><g opacity=".5" transform="translate(10)"><g style="all:inherit"><rect width="10" height="10"/></g></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="tr\61nsform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g><g opacity=".8" transform="translate(10)"><g opacity=".5"><rect width="10" height="10" fill="red"/></g><g opacity=".6"><circle r="5"/></g></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="transform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><g style="all:inherit"><rect width="10" height="10"/></g></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="tr\61nsform:inherit"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
<g opacity=".8"><g opacity=".5" transform="translate(10)"><rect width="10" height="10" style="fill:red"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g>
</svg>

```
