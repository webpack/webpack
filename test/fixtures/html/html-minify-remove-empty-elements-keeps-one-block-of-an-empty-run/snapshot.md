## tokenizes: tokens

```
open[0,9|1,8] text[9,10] open[10,15|11,14] close[15,21|17,20] open[21,26|22,25] close[26,32|28,31] text[32,33] close[33,43|35,42] open[43,52|44,51] text[52,53] open[53,58|54,57] close[58,64|60,63] open[64,70|65,69] close[70,77|72,76] open[77,82|78,81] close[82,88|84,87] text[88,89] close[89,99|91,98] open[99,108|100,107] open[108,111|109,110] text[111,112] close[112,116|114,115] open[116,121|117,120] close[121,127|123,126] open[127,133|128,132] close[133,140|135,139] open[140,145|141,144] close[145,151|147,150] open[151,154|152,153] text[154,155] close[155,159|157,158] close[159,169|161,168] open[169,178|170,177] text[178,179] open[179,185|180,184] close[185,192|187,191] open[192,197|193,196] close[197,203|199,202] open[203,208|204,207] close[208,214|210,213] open[214,219|215,218] close[219,225|221,224] open[225,231|226,230] close[231,238|233,237] text[238,239] close[239,249|241,248] open[249,258|250,257] text[258,259] open[259,264|260,263] open[264,269|265,268] close[269,275|271,274] open[275,280|276,279] close[280,286|282,285] close[286,292|288,291] open[292,297|293,296] close[297,303|299,302] text[303,304] close[304,314|306,313] open[314,323|315,322] text[323,324] open[324,329|325,328] close[329,335|331,334] open[335,340|336,339] close[340,346|342,345] open[346,349|347,348] text[349,350] close[350,354|352,353] close[354,364|356,363] open[364,373|365,372] open[373,376|374,375] text[376,377] close[377,381|379,380] open[381,386|382,385] close[386,392|388,391] open[392,397|393,396] close[397,403|399,402] text[403,404] close[404,414|406,413] open[414,423|415,422] text[423,424] open[424,429|425,428] close[429,435|431,434] open[435,441|436,440] close[441,448|443,447] close[448,458|450,457] open[458,467|459,466] open[467,473|468,472] close[473,480|475,479] open[480,485|481,484] close[485,491|487,490] text[491,492] close[492,502|494,501] end=502
```

## parses: tree

```
Document[0,502]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,43] name="section" name[1,8] content[9,33] startTag[0,9] endTag[33,43]
        childNodes[0]: Text[9,10] value="a"
        childNodes[1]: Element[10,21] name="div" name[11,14] content[15,15] startTag[10,15] endTag[15,21]
        childNodes[2]: Element[21,32] name="div" name[22,25] content[26,26] startTag[21,26] endTag[26,32]
        childNodes[3]: Text[32,33] value="b"
      childNodes[1]: Element[43,99] name="section" name[44,51] content[52,89] startTag[43,52] endTag[89,99]
        childNodes[0]: Text[52,53] value="a"
        childNodes[1]: Element[53,64] name="div" name[54,57] content[58,58] startTag[53,58] endTag[58,64]
        childNodes[2]: Element[64,77] name="span" name[65,69] content[70,70] startTag[64,70] endTag[70,77]
        childNodes[3]: Element[77,88] name="div" name[78,81] content[82,82] startTag[77,82] endTag[82,88]
        childNodes[4]: Text[88,89] value="b"
      childNodes[2]: Element[99,169] name="section" name[100,107] content[108,159] startTag[99,108] endTag[159,169]
        childNodes[0]: Element[108,116] name="b" name[109,110] content[111,112] startTag[108,111] endTag[112,116]
          childNodes: Text[111,112] value="a"
        childNodes[1]: Element[116,127] name="div" name[117,120] content[121,121] startTag[116,121] endTag[121,127]
        childNodes[2]: Element[127,140] name="span" name[128,132] content[133,133] startTag[127,133] endTag[133,140]
        childNodes[3]: Element[140,151] name="div" name[141,144] content[145,145] startTag[140,145] endTag[145,151]
        childNodes[4]: Element[151,159] name="b" name[152,153] content[154,155] startTag[151,154] endTag[155,159]
          childNodes: Text[154,155] value="b"
      childNodes[3]: Element[169,249] name="section" name[170,177] content[178,239] startTag[169,178] endTag[239,249]
        childNodes[0]: Text[178,179] value="a"
        childNodes[1]: Element[179,192] name="span" name[180,184] content[185,185] startTag[179,185] endTag[185,192]
        childNodes[2]: Element[192,203] name="div" name[193,196] content[197,197] startTag[192,197] endTag[197,203]
        childNodes[3]: Element[203,214] name="div" name[204,207] content[208,208] startTag[203,208] endTag[208,214]
        childNodes[4]: Element[214,225] name="div" name[215,218] content[219,219] startTag[214,219] endTag[219,225]
        childNodes[5]: Element[225,238] name="span" name[226,230] content[231,231] startTag[225,231] endTag[231,238]
        childNodes[6]: Text[238,239] value="b"
      childNodes[4]: Element[249,314] name="section" name[250,257] content[258,304] startTag[249,258] endTag[304,314]
        childNodes[0]: Text[258,259] value="a"
        childNodes[1]: Element[259,292] name="div" name[260,263] content[264,286] startTag[259,264] endTag[286,292]
          childNodes[0]: Element[264,275] name="div" name[265,268] content[269,269] startTag[264,269] endTag[269,275]
          childNodes[1]: Element[275,286] name="div" name[276,279] content[280,280] startTag[275,280] endTag[280,286]
        childNodes[2]: Element[292,303] name="div" name[293,296] content[297,297] startTag[292,297] endTag[297,303]
        childNodes[3]: Text[303,304] value="b"
      childNodes[5]: Element[314,364] name="section" name[315,322] content[323,354] startTag[314,323] endTag[354,364]
        childNodes[0]: Text[323,324] value="a"
        childNodes[1]: Element[324,335] name="div" name[325,328] content[329,329] startTag[324,329] endTag[329,335]
        childNodes[2]: Element[335,346] name="div" name[336,339] content[340,340] startTag[335,340] endTag[340,346]
        childNodes[3]: Element[346,354] name="p" name[347,348] content[349,350] startTag[346,349] endTag[350,354]
          childNodes: Text[349,350] value="b"
      childNodes[6]: Element[364,414] name="section" name[365,372] content[373,404] startTag[364,373] endTag[404,414]
        childNodes[0]: Element[373,381] name="p" name[374,375] content[376,377] startTag[373,376] endTag[377,381]
          childNodes: Text[376,377] value="a"
        childNodes[1]: Element[381,392] name="div" name[382,385] content[386,386] startTag[381,386] endTag[386,392]
        childNodes[2]: Element[392,403] name="div" name[393,396] content[397,397] startTag[392,397] endTag[397,403]
        childNodes[3]: Text[403,404] value="b"
      childNodes[7]: Element[414,458] name="section" name[415,422] content[423,448] startTag[414,423] endTag[448,458]
        childNodes[0]: Text[423,424] value="a"
        childNodes[1]: Element[424,435] name="div" name[425,428] content[429,429] startTag[424,429] endTag[429,435]
        childNodes[2]: Element[435,448] name="span" name[436,440] content[441,441] startTag[435,441] endTag[441,448]
      childNodes[8]: Element[458,502] name="section" name[459,466] content[467,492] startTag[458,467] endTag[492,502]
        childNodes[0]: Element[467,480] name="span" name[468,472] content[473,473] startTag[467,473] endTag[473,480]
        childNodes[1]: Element[480,491] name="div" name[481,484] content[485,485] startTag[480,485] endTag[485,491]
        childNodes[2]: Text[491,492] value="b"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section
  >a<div></div
  ><div></div>b</section
><section
  >a<div></div
  ><span></span
  ><div></div>b</section
><section
  ><b>a</b
  ><div></div
  ><span></span
  ><div></div
  ><b>b</b></section
><section
  >a<span></span
  ><div></div
  ><div></div
  ><div></div
  ><span></span>b</section
><section
  >a<div><div></div><div></div></div
  ><div></div>b</section
><section
  >a<div></div
  ><div></div
  ><p>b</p></section
><section
  ><p>a</p
  ><div></div
  ><div></div>b</section
><section
  >a<div></div
  ><span></span></section
><section><span></span><div></div>b</section>
```

## prints {"mode":"minify"}: code

```
<section>a<div></div><div></div>b</section><section>a<div></div><span></span><div></div>b</section><section><b>a</b><div></div><span></span><div></div><b>b</b></section><section>a<span></span><div></div><div></div><div></div><span></span>b</section><section>a<div><div></div><div></div></div><div></div>b</section><section>a<div></div><div></div><p>b</section><section><p>a<div></div><div></div>b</section><section>a<div></div><span></span></section><section><span></span><div></div>b</section>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<section>a<div></div>b</section><section>a<div></div>b</section><section><b>a</b><div></div><b>b</b></section><section>a<div></div>b</section><section>a<div></div>b</section><section>a<p>b</section><section><p>a</p>b</section><section>a</section><section>b</section>
```

## prints {"mode":"copy"}: code

```
<section>a<div></div><div></div>b</section><section>a<div></div><span></span><div></div>b</section><section><b>a</b><div></div><span></span><div></div><b>b</b></section><section>a<span></span><div></div><div></div><div></div><span></span>b</section><section>a<div><div></div><div></div></div><div></div>b</section><section>a<div></div><div></div><p>b</p></section><section><p>a</p><div></div><div></div>b</section><section>a<div></div><span></span></section><section><span></span><div></div>b</section>
```
