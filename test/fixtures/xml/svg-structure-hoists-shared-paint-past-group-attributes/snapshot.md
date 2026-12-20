## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,51|53,55|52,53|55,56]" attr[57,63|65,72|64,65|72,73]" attr[74,80|82,83|81,82|83,84]" open[41,85|42,43] attr[91,95|97,100|96,97|100,101]" attr[102,103|105,111|104,105|111,112]" open[85,114|86,90|112,113]/ attr[120,124|126,129|125,126|129,130]" attr[131,132|134,140|133,134|140,141]" open[114,143|115,119|141,142]/ close[143,147|145,146] text[147,148] open[148,154|149,153] attr[162,164|166,167|165,166|167,168]" open[154,169|155,161] attr[178,189|191,194|190,191|194,195]" open[169,197|170,177|195,196]/ close[197,206|199,205] close[206,213|208,212] text[213,214] attr[217,223|225,232|224,225|232,233]" attr[234,241|243,245|242,243|245,246]" open[214,247|215,216] attr[253,257|259,262|258,259|262,263]" attr[264,270|272,276|271,272|276,277]" attr[278,279|281,287|280,281|287,288]" open[247,290|248,252|288,289]/ attr[296,300|302,305|301,302|305,306]" attr[307,313|315,319|314,315|319,320]" attr[321,333|335,336|334,335|336,337]" attr[338,339|341,347|340,341|347,348]" open[290,350|291,295|348,349]/ close[350,354|352,353] text[354,355] attr[358,363|365,377|364,365|377,378]" open[355,379|356,357] attr[385,389|391,394|390,391|394,395]" attr[396,397|399,405|398,399|405,406]" open[379,408|380,384|406,407]/ attr[414,418|420,423|419,420|423,424]" attr[425,426|428,434|427,428|434,435]" open[408,437|409,413|435,436]/ close[437,441|439,440] text[441,442] attr[445,452|454,456|453,454|456,457]" open[442,458|443,444] attr[464,468|470,473|469,470|473,474]" attr[475,476|478,484|477,478|484,485]" open[458,487|459,463|485,486]/ attr[493,497|499,502|498,499|502,503]" attr[504,505|507,513|506,507|513,514]" open[487,516|488,492|514,515]/ close[516,520|518,519] text[520,521] close[521,527|523,526] text[527,528] end=528
```

## parses: tree

```
Document[0,528]
  childNodes: Element[0,527] name="svg" name[1,4] content[40,521] startTag[0,40] endTag[521,527]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,147] name="g" name[42,43] content[85,143] startTag[41,85] endTag[143,147]
      attributes[0]: Attribute[44,56] name="opacity" value=".5" name[44,51] value[53,55]
      attributes[1]: Attribute[57,73] name="filter" value="url(#f)" name[57,63] value[65,72]
      attributes[2]: Attribute[74,84] name="data-x" value="1" name[74,80] value[82,83]
      childNodes[0]: Element[85,114] name="path" selfClosing name[86,90] content[114,114] startTag[85,114]
        attributes[0]: Attribute[91,101] name="fill" value="red" name[91,95] value[97,100]
        attributes[1]: Attribute[102,112] name="d" value="M0 0h1" name[102,103] value[105,111]
      childNodes[1]: Element[114,143] name="path" selfClosing name[115,119] content[143,143] startTag[114,143]
        attributes[0]: Attribute[120,130] name="fill" value="red" name[120,124] value[126,129]
        attributes[1]: Attribute[131,141] name="d" value="M0 0v1" name[131,132] value[134,140]
    childNodes[2]: Text[147,148] value="\n"
    childNodes[3]: Element[148,213] name="defs" name[149,153] content[154,206] startTag[148,154] endTag[206,213]
      childNodes: Element[154,206] name="filter" name[155,161] content[169,197] startTag[154,169] endTag[197,206]
        attributes: Attribute[162,168] name="id" value="f" name[162,164] value[166,167]
        childNodes: Element[169,197] name="feFlood" selfClosing name[170,177] content[197,197] startTag[169,197]
          attributes: Attribute[178,195] name="flood-color" value="red" name[178,189] value[191,194]
    childNodes[4]: Text[213,214] value="\n"
    childNodes[5]: Element[214,354] name="g" name[215,216] content[247,350] startTag[214,247] endTag[350,354]
      attributes[0]: Attribute[217,233] name="filter" value="url(#f)" name[217,223] value[225,232]
      attributes[1]: Attribute[234,246] name="opacity" value=".5" name[234,241] value[243,245]
      childNodes[0]: Element[247,290] name="path" selfClosing name[248,252] content[290,290] startTag[247,290]
        attributes[0]: Attribute[253,263] name="fill" value="red" name[253,257] value[259,262]
        attributes[1]: Attribute[264,277] name="stroke" value="blue" name[264,270] value[272,276]
        attributes[2]: Attribute[278,288] name="d" value="M0 0h1" name[278,279] value[281,287]
      childNodes[1]: Element[290,350] name="path" selfClosing name[291,295] content[350,350] startTag[290,350]
        attributes[0]: Attribute[296,306] name="fill" value="red" name[296,300] value[302,305]
        attributes[1]: Attribute[307,320] name="stroke" value="blue" name[307,313] value[315,319]
        attributes[2]: Attribute[321,337] name="stroke-width" value="2" name[321,333] value[335,336]
        attributes[3]: Attribute[338,348] name="d" value="M0 0v1" name[338,339] value[341,347]
    childNodes[6]: Text[354,355] value="\n"
    childNodes[7]: Element[355,441] name="g" name[356,357] content[379,437] startTag[355,379] endTag[437,441]
      attributes: Attribute[358,378] name="style" value="fill:url(#p)" name[358,363] value[365,377]
      childNodes[0]: Element[379,408] name="path" selfClosing name[380,384] content[408,408] startTag[379,408]
        attributes[0]: Attribute[385,395] name="fill" value="red" name[385,389] value[391,394]
        attributes[1]: Attribute[396,406] name="d" value="M0 0h1" name[396,397] value[399,405]
      childNodes[1]: Element[408,437] name="path" selfClosing name[409,413] content[437,437] startTag[408,437]
        attributes[0]: Attribute[414,424] name="fill" value="red" name[414,418] value[420,423]
        attributes[1]: Attribute[425,435] name="d" value="M0 0v1" name[425,426] value[428,434]
    childNodes[8]: Text[441,442] value="\n"
    childNodes[9]: Element[442,520] name="g" name[443,444] content[458,516] startTag[442,458] endTag[516,520]
      attributes: Attribute[445,457] name="opacity" value=".5" name[445,452] value[454,456]
      childNodes[0]: Element[458,487] name="path" selfClosing name[459,463] content[487,487] startTag[458,487]
        attributes[0]: Attribute[464,474] name="fill" value="red" name[464,468] value[470,473]
        attributes[1]: Attribute[475,485] name="d" value="M0 0h1" name[475,476] value[478,484]
      childNodes[1]: Element[487,516] name="path" selfClosing name[488,492] content[516,516] startTag[487,516]
        attributes[0]: Attribute[493,503] name="fill" value="red" name[493,497] value[499,502]
        attributes[1]: Attribute[504,514] name="d" value="M0 0v1" name[504,505] value[507,513]
    childNodes[10]: Text[520,521] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g opacity=".5" filter="url(#f)" data-x="1"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
<defs><filter id="f"><feFlood flood-color="red"/></filter></defs>
<g filter="url(#f)" opacity=".5"><path fill="red" stroke="blue" d="M0 0h1"/><path fill="red" stroke="blue" stroke-width="2" d="M0 0v1"/></g>
<g style="fill:url(#p)"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
<g opacity=".5"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g opacity=".5" filter="url(#f)" data-x="1"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g><filter id="f"><feFlood flood-color="red"/></filter><g filter="url(#f)" opacity=".5"><path fill="red" stroke="blue" d="M0 0h1"/><path fill="red" stroke="blue" stroke-width="2" d="M0 0v1"/></g><g fill="url(#p)"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g><g opacity=".5" fill="red"><path d="M0 0h1"/><path d="M0 0v1"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g opacity=".5" filter="url(#f)" data-x="1"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
<defs><filter id="f"><feFlood flood-color="red"/></filter></defs>
<g filter="url(#f)" opacity=".5"><path fill="red" stroke="blue" d="M0 0h1"/><path fill="red" stroke="blue" stroke-width="2" d="M0 0v1"/></g>
<g style="fill:url(#p)"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
<g opacity=".5"><path fill="red" d="M0 0h1"/><path fill="red" d="M0 0v1"/></g>
</svg>

```
