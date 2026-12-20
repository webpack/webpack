## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,51] close[51,59|53,58] text[59,60] open[60,66|61,65] open[66,72|67,71] open[72,78|73,77] text[78,79] attr[85,92|94,99|93,94|99,100]" open[79,101|80,84] attr[107,110|112,119|111,112|119,120]" attr[121,125|127,132|126,127|132,133]" open[101,134|102,106] text[134,135] close[135,142|137,141] text[142,143] open[143,149|144,148] text[149,150] open[150,155|151,154] close[155,161|157,160] open[161,164|162,163] text[164,178] close[178,182|180,181] text[182,183] attr[188,190|192,197|191,192|197,198]" open[183,199|184,187] close[199,205|201,204] attr[210,215|217,223|216,217|223,224]" open[205,225|206,209] close[225,231|227,230] text[231,232] attr[240,243|245,249|244,245|249,250]" open[232,251|233,239] close[251,260|253,259] text[260,261] open[261,269|262,268] close[269,278|271,277] open[278,284|279,283] close[284,291|286,290] open[291,301|292,300] close[301,312|303,311] open[312,322|313,321] close[322,333|324,332] text[333,334] open[334,344|335,343] close[344,355|346,354] open[355,362|356,361] close[362,370|364,369] open[370,378|371,377] close[378,387|380,386] open[387,395|388,394] close[395,404|397,403] text[404,405] open[405,412|406,411] open[412,416|413,415] open[416,420|417,419] close[420,425|422,424] open[425,429|426,428] text[429,430] close[430,435|432,434] close[435,440|437,439] close[440,448|442,447] text[448,449] open[449,453|450,452] attr[458,461|463,468|462,463|468,469]" open[453,470|454,457] open[470,477|471,476] text[477,478] open[478,483|479,482] close[483,489|485,488] text[489,490] open[490,495|491,494] open[495,501|496,500] close[501,508|503,507] close[508,514|510,513] text[514,515] open[515,520|516,519] text[520,521] close[521,527|523,526] text[527,528] open[528,535|529,534] text[535,542] close[542,550|544,549] text[550,551] attr[556,561|563,569|562,563|569,570]" open[551,571|552,555] close[571,577|573,576] text[577,578] attr[584,586|588,589|587,588|589,590]" attr[591,596|598,604|597,598|604,605]" open[578,606|579,583] close[606,613|608,612] text[613,614] attr[622,628|630,654|629,630|654,655]" open[614,656|615,621] close[656,665|658,664] text[665,666] close[666,673|668,672] text[673,674] close[674,681|676,680] text[681,682] end=682
```

## parses: tree

```
Document[0,682]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,682] name="html" name[17,21] content[22,682] startTag[16,22]
    childNodes[0]: Element[23,135] name="head" name[24,28] content[29,135] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,59] name="title" name[31,36] content[37,51] startTag[30,37] endTag[51,59]
        childNodes: Text[37,51] value="Empty elements"
      childNodes[2]: Text[59,60] value="\n"
      childNodes[3]: Element[60,66] name="meta" selfClosing name[61,65] content[66,66] startTag[60,66]
      childNodes[4]: Element[66,72] name="link" selfClosing name[67,71] content[72,72] startTag[66,72]
      childNodes[5]: Element[72,78] name="base" selfClosing name[73,77] content[78,78] startTag[72,78]
      childNodes[6]: Text[78,79] value="\n"
      childNodes[7]: Element[79,101] name="meta" selfClosing name[80,84] content[101,101] startTag[79,101]
        attributes: Attribute[85,100] name="charset" value="utf-8" name[85,92] value[94,99]
      childNodes[8]: Element[101,134] name="link" selfClosing name[102,106] content[134,134] startTag[101,134]
        attributes[0]: Attribute[107,120] name="rel" value="preload" name[107,110] value[112,119]
        attributes[1]: Attribute[121,133] name="href" value="x.css" name[121,125] value[127,132]
      childNodes[9]: Text[134,135] value="\n"
    childNodes[1]: Text[142,143] value="\n"
    childNodes[2]: Element[143,682] name="body" name[144,148] content[149,682] startTag[143,149]
      childNodes[0]: Text[149,150] value="\n"
      childNodes[1]: Element[150,161] name="div" name[151,154] content[155,155] startTag[150,155] endTag[155,161]
      childNodes[2]: Element[161,182] name="p" name[162,163] content[164,178] startTag[161,164] endTag[178,182]
        childNodes: Text[164,178] value="kept: has text"
      childNodes[3]: Text[182,183] value="\n"
      childNodes[4]: Element[183,205] name="div" name[184,187] content[199,199] startTag[183,199] endTag[199,205]
        attributes: Attribute[188,198] name="id" value="mount" name[188,190] value[192,197]
      childNodes[5]: Element[205,231] name="div" name[206,209] content[225,225] startTag[205,225] endTag[225,231]
        attributes: Attribute[210,224] name="class" value="spacer" name[210,215] value[217,223]
      childNodes[6]: Text[231,232] value="\n"
      childNodes[7]: Element[232,260] name="script" name[233,239] content[251,251] startTag[232,251] endTag[251,260]
        attributes: Attribute[240,250] name="src" value="x.js" name[240,243] value[245,249]
      childNodes[8]: Text[260,261] value="\n"
      childNodes[9]: Element[261,278] name="canvas" name[262,268] content[269,269] startTag[261,269] endTag[269,278]
      childNodes[10]: Element[278,291] name="slot" name[279,283] content[284,284] startTag[278,284] endTag[284,291]
      childNodes[11]: Element[291,312] name="template" name[292,300] content[301,301] startTag[291,301] endTag[301,312]
        content: DocumentFragment[0,0]
      childNodes[12]: Element[312,333] name="textarea" name[313,321] content[322,322] startTag[312,322] endTag[322,333]
      childNodes[13]: Text[333,334] value="\n"
      childNodes[14]: Element[334,355] name="progress" name[335,343] content[344,344] startTag[334,344] endTag[344,355]
      childNodes[15]: Element[355,370] name="meter" name[356,361] content[362,362] startTag[355,362] endTag[362,370]
      childNodes[16]: Element[370,387] name="output" name[371,377] content[378,378] startTag[370,378] endTag[378,387]
      childNodes[17]: Element[387,404] name="dialog" name[388,394] content[395,395] startTag[387,395] endTag[395,404]
      childNodes[18]: Text[404,405] value="\n"
      childNodes[19]: Element[405,448] name="table" name[406,411] content[412,440] startTag[405,412] endTag[440,448]
        childNodes: Element[412,440] name="tbody" name[413,415] content[416,440]
          childNodes: Element[412,435] name="tr" name[413,415] content[416,435] startTag[412,416]
            childNodes[0]: Element[416,425] name="td" name[417,419] content[420,420] startTag[416,420] endTag[420,425]
            childNodes[1]: Element[425,435] name="td" name[426,428] content[429,430] startTag[425,429] endTag[430,435]
              childNodes: Text[429,430] value="a"
      childNodes[20]: Text[448,449] value="\n"
      childNodes[21]: Element[449,453] name="br" selfClosing name[450,452] content[453,453] startTag[449,453]
      childNodes[22]: Element[453,470] name="img" selfClosing name[454,457] content[470,470] startTag[453,470]
        attributes: Attribute[458,469] name="src" value="x.png" name[458,461] value[463,468]
      childNodes[23]: Element[470,477] name="input" selfClosing name[471,476] content[477,477] startTag[470,477]
      childNodes[24]: Text[477,478] value="\n"
      childNodes[25]: Element[478,489] name="svg" svg name[479,482] content[483,483] startTag[478,483] endTag[483,489]
      childNodes[26]: Text[489,490] value="\n"
      childNodes[27]: Element[490,514] name="div" name[491,494] content[495,508] startTag[490,495] endTag[508,514]
        childNodes: Element[495,508] name="span" name[496,500] content[501,501] startTag[495,501] endTag[501,508]
      childNodes[28]: Text[514,515] value="\n"
      childNodes[29]: Element[515,527] name="div" name[516,519] content[520,521] startTag[515,520] endTag[521,527]
        childNodes: Text[520,521] value=" "
      childNodes[30]: Text[527,528] value="\n"
      childNodes[31]: Element[528,550] name="style" name[529,534] content[535,542] startTag[528,535] endTag[542,550]
        childNodes: Text[535,542] value=".gone{}"
      childNodes[32]: Text[550,551] value="\n"
      childNodes[33]: Element[551,577] name="div" name[552,555] content[571,571] startTag[551,571] endTag[571,577]
        attributes: Attribute[556,570] name="style" value="color:" name[556,561] value[563,569]
      childNodes[34]: Text[577,578] value="\n"
      childNodes[35]: Element[578,613] name="span" name[579,583] content[606,606] startTag[578,606] endTag[606,613]
        attributes[0]: Attribute[584,590] name="id" value="k" name[584,586] value[588,589]
        attributes[1]: Attribute[591,605] name="style" value="color:" name[591,596] value[598,604]
      childNodes[36]: Text[613,614] value="\n"
      childNodes[37]: Element[614,665] name="iframe" name[615,621] content[656,656] startTag[614,656] endTag[656,665]
        attributes: Attribute[622,655] name="srcdoc" value="<style>.nested{}</style>" name[622,628] value[630,654]
      childNodes[38]: Text[665,682] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>Empty elements</title>
<meta /><link /><base />
<meta charset="utf-8" /><link rel="preload" href="x.css" />
</head>
<body>
<div></div><p>kept: has text</p>
<div id="mount"></div><div class="spacer"></div>
<script src="x.js"></script>
<canvas></canvas><slot></slot><template></template><textarea></textarea>
<progress></progress><meter></meter><output></output><dialog></dialog>
<table><tr><td></td><td>a</td></tr></table>
<br /><img src="x.png" /><input />
<svg></svg>
<div><span></span></div>
<div> </div>
<style>.gone{}</style>
<div style="color:"></div>
<span id="k" style="color:"></span>
<iframe srcdoc="<style>.nested{}</style>"></iframe>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Empty elements</title><meta><link><base><meta charset=utf-8><link rel=preload href=x.css></head><body>
<div></div><p>kept: has text</p>
<div id=mount></div><div class=spacer></div>
<script src=x.js></script>
<canvas></canvas><slot></slot><template></template><textarea></textarea>
<progress></progress><meter></meter><output></output><dialog></dialog>
<table><tr><td><td>a</table>
<br><img src=x.png><input>
<svg></svg>
<div><span></span></div>
<div> </div>
<style>.gone{}</style>
<div style=color:></div>
<span id=k style=color:></span>
<iframe srcdoc="<style>.nested{}</style>"></iframe>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Empty elements</title>
<meta><link><base>
<meta charset="utf-8"><link rel="preload" href="x.css">
</head>
<body>
<div></div><p>kept: has text</p>
<div id="mount"></div><div class="spacer"></div>
<script src="x.js"></script>
<canvas></canvas><slot></slot><template></template><textarea></textarea>
<progress></progress><meter></meter><output></output><dialog></dialog>
<table><tr><td></td><td>a</td></tr></table>
<br><img src="x.png"><input>
<svg></svg>
<div><span></span></div>
<div> </div>
<style>.gone{}</style>
<div style="color:"></div>
<span id="k" style="color:"></span>
<iframe srcdoc="<style>.nested{}</style>"></iframe>
</body>
</html>

```
