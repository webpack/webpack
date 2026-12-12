## tokenizes: tokens

```
attr[8,11|13,18|12,13|18,19]" open[0,20|1,7] text[20,21] close[21,30|23,29] text[30,31] attr[37,40|42,56|41,42|56,57]" attr[58,63|65,82|64,65|82,83]" attr[84,88|90,95|89,90|95,96]" open[31,97|32,36] text[97,98] attr[104,107|109,116|108,109|116,117]" attr[118,120|122,128|121,122|128,129]" attr[130,138|140,150|139,140|150,151]" attr[152,156|158,162|157,158|162,163]" open[98,164|99,103] text[164,165] attr[170,174|176,185|175,176|185,186]" attr[187,196|198,207|197,198|207,208]" attr[209,221|223,235|222,223|235,236]" attr[237,250|252,258|251,252|258,259]" attr[260,268|270,275|269,270|275,276]" open[165,277|166,169] text[277,278] close[278,284|280,283] text[284,285] open[285,292|286,291] open[292,296|293,295] attr[300,302|304,305|303,304|305,306]" open[296,307|297,299] text[307,308] close[308,313|310,312] attr[317,324|326,336|325,326|336,337]" open[313,338|314,316] text[338,339] close[339,344|341,343] close[344,349|346,348] close[349,357|351,356] text[357,358] open[358,362|359,361] attr[366,371|373,377|372,373|377,378]" open[362,379|363,365] text[379,380] close[380,385|382,384] close[385,390|387,389] text[390,391] attr[396,399|401,406|400,401|406,407]" attr[408,414|416,420|415,416|420,421]" attr[422,428|430,434|429,430|434,435]" attr[436,444|446,455|445,446|455,456]" attr[457,463|465,472|464,465|472,473]" attr[474,477|479,480|478,479|480,481]" open[391,482|392,395] text[482,483] attr[491,499|501,506|500,501|506,507]" attr[508,512|514,521|513,514|521,522]" attr[523,528|530,534|529,530|534,535]" attr[536,542|544,548|543,544|548,549]" open[483,550|484,490] close[550,559|552,558] text[559,560] end=560
```

## parses: tree

```
Document[0,560]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="output" name[1,7] content[20,21] startTag[0,20] endTag[21,30]
        attributes: Attribute[8,19] name="for" value="a   b" name[8,11] value[13,18]
        childNodes: Text[20,21] value="t"
      childNodes[1]: Text[30,31] value="\n"
      childNodes[2]: Element[31,97] name="link" selfClosing name[32,36] content[97,97] startTag[31,97]
        attributes[0]: Attribute[37,57] name="rel" value="  stylesheet  " name[37,40] value[42,56]
        attributes[1]: Attribute[58,83] name="sizes" value="  16x16   32x32  " name[58,63] value[65,82]
        attributes[2]: Attribute[84,96] name="href" value="s.css" name[84,88] value[90,95]
      childNodes[3]: Text[97,98] value="\n"
      childNodes[4]: Element[98,164] name="link" selfClosing name[99,103] content[164,164] startTag[98,164]
        attributes[0]: Attribute[104,117] name="rel" value="preload" name[104,107] value[109,116]
        attributes[1]: Attribute[118,129] name="as" value="script" name[118,120] value[122,128]
        attributes[2]: Attribute[130,151] name="blocking" value="  render  " name[130,138] value[140,150]
        attributes[3]: Attribute[152,163] name="href" value="p.js" name[152,156] value[158,162]
      childNodes[5]: Text[164,165] value="\n"
      childNodes[6]: Element[165,284] name="div" name[166,169] content[277,278] startTag[165,277] endTag[278,284]
        attributes[0]: Attribute[170,186] name="part" value="  a   b  " name[170,174] value[176,185]
        attributes[1]: Attribute[187,208] name="itemscope" value="itemscope" name[187,196] value[198,207]
        attributes[2]: Attribute[209,236] name="headingreset" value="headingreset" name[209,221] value[223,235]
        attributes[3]: Attribute[237,259] name="headingoffset" value="  02  " name[237,250] value[252,258]
        attributes[4]: Attribute[260,276] name="tabindex" value=" -01 " name[260,268] value[270,275]
        childNodes: Text[277,278] value="t"
      childNodes[7]: Text[284,285] value="\n"
      childNodes[8]: Element[285,357] name="table" name[286,291] content[292,349] startTag[285,292] endTag[349,357]
        childNodes: Element[292,349] name="tbody" name[293,295] content[296,349]
          childNodes: Element[292,344] name="tr" name[293,295] content[296,344] startTag[292,296]
            childNodes[0]: Element[296,313] name="th" name[297,299] content[307,308] startTag[296,307] endTag[308,313]
              attributes: Attribute[300,306] name="id" value="h" name[300,302] value[304,305]
              childNodes: Text[307,308] value="h"
            childNodes[1]: Element[313,344] name="td" name[314,316] content[338,339] startTag[313,338] endTag[339,344]
              attributes: Attribute[317,337] name="headers" value="  h   h2  " name[317,324] value[326,336]
              childNodes: Text[338,339] value="t"
      childNodes[9]: Text[357,358] value="\n"
      childNodes[10]: Element[358,390] name="ol" name[359,361] content[362,385] startTag[358,362] endTag[385,390]
        childNodes: Element[362,385] name="li" name[363,365] content[379,380] startTag[362,379] endTag[380,385]
          attributes: Attribute[366,378] name="value" value=" +5 " name[366,371] value[373,377]
          childNodes: Text[379,380] value="t"
      childNodes[11]: Text[390,391] value="\n"
      childNodes[12]: Element[391,482] name="img" selfClosing name[392,395] content[482,482] startTag[391,482]
        attributes[0]: Attribute[396,407] name="src" value="a.png" name[396,399] value[401,406]
        attributes[1]: Attribute[408,421] name="hspace" value=" 04 " name[408,414] value[416,420]
        attributes[2]: Attribute[422,435] name="vspace" value="  0 " name[422,428] value[430,434]
        attributes[3]: Attribute[436,456] name="longdesc" value="  d.html " name[436,444] value[446,455]
        attributes[4]: Attribute[457,473] name="lowsrc" value=" l.png " name[457,463] value[465,472]
        attributes[5]: Attribute[474,481] name="alt" value="t" name[474,477] value[479,480]
      childNodes[13]: Text[482,483] value="\n"
      childNodes[14]: Element[483,559] name="object" name[484,490] content[550,550] startTag[483,550] endTag[550,559]
        attributes[0]: Attribute[491,507] name="codebase" value="  c/ " name[491,499] value[501,506]
        attributes[1]: Attribute[508,522] name="data" value=" o.bin " name[508,512] value[514,521]
        attributes[2]: Attribute[523,535] name="width" value=" 08 " name[523,528] value[530,534]
        attributes[3]: Attribute[536,549] name="hspace" value=" 02 " name[536,542] value[544,548]
      childNodes[15]: Text[559,560] value="\n"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<output for="a   b">t</output>
<link rel="  stylesheet  " sizes="  16x16   32x32  " href="s.css">
<link rel="preload" as="script" blocking="  render  " href="p.js">
<div
  part="  a   b  " itemscope="itemscope" headingreset="headingreset"
  headingoffset="  02  " tabindex=" -01 "
>t</div>
<table><tr><th id="h">h</th><td headers="  h   h2  ">t</td></tr></table>
<ol><li value=" +5 ">t</li></ol>
<img
  src="a.png" hspace=" 04 " vspace="  0 " longdesc="  d.html " lowsrc=" l.png "
  alt="t"
>
<object codebase="  c/ " data=" o.bin " width=" 08 " hspace=" 02 "></object>

```

## prints {"mode":"minify"}: code

```
<output for="a b">t</output>
<link rel=stylesheet sizes="16x16 32x32" href=s.css>
<link rel=preload as=script blocking=render href=p.js>
<div part="a b" itemscope headingreset headingoffset=2 tabindex=-1>t</div>
<table><tr><th id=h>h<td headers="h h2">t</table>
<ol><li value=5>t</ol>
<img src=a.png hspace=4 vspace=0 longdesc=d.html lowsrc=l.png alt=t>
<object codebase=c/ data=o.bin width=8 hspace=2></object>

```

## prints {"mode":"copy"}: code

```
<output for="a   b">t</output>
<link rel="  stylesheet  " sizes="  16x16   32x32  " href="s.css">
<link rel="preload" as="script" blocking="  render  " href="p.js">
<div part="  a   b  " itemscope="itemscope" headingreset="headingreset" headingoffset="  02  " tabindex=" -01 ">t</div>
<table><tr><th id="h">h</th><td headers="  h   h2  ">t</td></tr></table>
<ol><li value=" +5 ">t</li></ol>
<img src="a.png" hspace=" 04 " vspace="  0 " longdesc="  d.html " lowsrc=" l.png " alt="t">
<object codebase="  c/ " data=" o.bin " width=" 08 " hspace=" 02 "></object>

```
