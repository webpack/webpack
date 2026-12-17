## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,53] close[53,61|55,60] text[61,62] close[62,69|64,68] text[69,70] open[70,76|71,75] text[76,77] attr[82,87|89,89|88,89|89,90]" attr[91,93|95,95|94,95|95,96]" attr[97,102|104,104|103,104|104,105]" attr[106,109|111,111|110,111|111,112]" open[77,113|78,81] text[113,120] close[120,126|122,125] text[126,127] attr[132,137|139,141|138,139|141,142]" attr[143,145|147,153|146,147|153,154]" open[127,155|128,131] text[155,201] close[201,207|203,206] text[207,208] attr[213,218|-1,-1] open[208,219|209,212] text[219,247] close[247,253|249,252] text[253,254] attr[259,264|266,266|265,266|266,267]" attr[268,272|274,274|273,274|274,275]" open[254,276|255,258] text[276,343] close[343,349|345,348] text[349,350] attr[355,359|361,361|360,361|361,362]" open[350,363|351,354] text[363,404] close[404,410|406,409] text[410,411] attr[414,418|420,421|419,420|421,422]" attr[423,426|428,428|427,428|428,429]" attr[430,434|436,436|435,436|436,437]" open[411,438|412,413] text[438,479] close[479,483|481,482] text[483,484] open[484,491|485,490] open[491,495|492,494] attr[499,506|508,508|507,508|508,509]" open[495,510|496,498] text[510,527] close[527,535|529,534] text[535,536] attr[543,546|548,548|547,548|548,549]" attr[550,554|556,556|555,556|556,557]" attr[558,565|567,567|566,567|567,568]" attr[569,577|579,579|578,579|579,580]" attr[581,586|588,588|587,588|588,589]" open[536,590|537,542] text[590,629] close[629,637|631,636] text[637,638] attr[643,646|648,648|647,648|648,649]" attr[650,653|655,655|654,655|655,656]" open[638,657|639,642] text[657,712] close[712,718|714,717] text[718,719] attr[726,729|731,731|730,731|731,732]" open[719,733|720,725] text[733,780] close[780,788|782,787] text[788,789] attr[797,800|802,802|801,802|802,803]" open[789,804|790,796] text[804,837] close[837,846|839,845] text[846,847] attr[855,862|864,864|863,864|864,865]" attr[866,869|871,877|870,871|877,878]" open[847,879|848,854] close[879,888|881,887] text[888,889] attr[894,901|903,903|902,903|903,904]" attr[905,916|918,918|917,918|918,919]" open[889,920|890,893] text[920,966] close[966,972|968,971] text[972,973] attr[978,984|986,986|985,986|986,987]" attr[988,998|1000,1000|999,1000|1000,1001]" attr[1002,1006|1008,1008|1007,1008|1008,1009]" open[973,1010|974,977] text[1010,1032] close[1032,1038|1034,1037] text[1038,1039] attr[1044,1049|1051,1052|1050,1051|1052,1053]" attr[1054,1056|1058,1059|1057,1058|1059,1060]" attr[1061,1066|1068,1077|1067,1068|1077,1078]" attr[1079,1082|1084,1087|1083,1084|1087,1088]" open[1039,1089|1040,1043] text[1089,1110] close[1110,1116|1112,1115] text[1116,1117] close[1117,1124|1119,1123] text[1124,1125] close[1125,1132|1127,1131] text[1132,1133] end=1133
```

## parses: tree

```
Document[0,1133]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1133] name="html" name[17,21] content[22,1133] startTag[16,22]
    childNodes[0]: Element[23,62] name="head" name[24,28] content[29,62] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,61] name="title" name[31,36] content[37,53] startTag[30,37] endTag[53,61]
        childNodes: Text[37,53] value="Empty attributes"
      childNodes[2]: Text[61,62] value="\n"
    childNodes[1]: Text[69,70] value="\n"
    childNodes[2]: Element[70,1133] name="body" name[71,75] content[76,1133] startTag[70,76]
      childNodes[0]: Text[76,77] value="\n"
      childNodes[1]: Element[77,126] name="div" name[78,81] content[113,120] startTag[77,113] endTag[120,126]
        attributes[0]: Attribute[82,90] name="class" name[82,87] value[89,89]
        attributes[1]: Attribute[91,96] name="id" name[91,93] value[95,95]
        attributes[2]: Attribute[97,105] name="style" name[97,102] value[104,104]
        attributes[3]: Attribute[106,112] name="dir" name[106,109] value[111,111]
        childNodes: Text[113,120] value="dropped"
      childNodes[2]: Text[126,127] value="\n"
      childNodes[3]: Element[127,207] name="div" name[128,131] content[155,201] startTag[127,155] endTag[201,207]
        attributes[0]: Attribute[132,142] name="class" value="  " name[132,137] value[139,141]
        attributes[1]: Attribute[143,154] name="id" value=" " name[143,145] value[147,153]
        childNodes: Text[155,201] value="whitespace is empty too, however it is spelled"
      childNodes[4]: Text[207,208] value="\n"
      childNodes[5]: Element[208,253] name="div" name[209,212] content[219,247] startTag[208,219] endTag[247,253]
        attributes: Attribute[213,218] name="class" name[213,218]
        childNodes: Text[219,247] value="valueless is the empty value"
      childNodes[6]: Text[253,254] value="\n"
      childNodes[7]: Element[254,349] name="div" name[255,258] content[276,343] startTag[254,276] endTag[343,349]
        attributes[0]: Attribute[259,267] name="title" name[259,264] value[266,266]
        attributes[1]: Attribute[268,275] name="lang" name[268,272] value[274,274]
        childNodes: Text[276,343] value="kept: an empty value means something the spec does not give absence"
      childNodes[8]: Text[349,350] value="\n"
      childNodes[9]: Element[350,410] name="div" name[351,354] content[363,404] startTag[350,363] endTag[404,410]
        attributes: Attribute[355,362] name="part" name[355,359] value[361,361]
        childNodes: Text[363,404] value="dropped: an empty token list is no tokens"
      childNodes[10]: Text[410,411] value="\n"
      childNodes[11]: Element[411,483] name="a" name[412,413] content[438,479] startTag[411,438] endTag[479,483]
        attributes[0]: Attribute[414,422] name="href" value="x" name[414,418] value[420,421]
        attributes[1]: Attribute[423,429] name="rel" name[423,426] value[428,428]
        attributes[2]: Attribute[430,437] name="ping" name[430,434] value[436,436]
        childNodes: Text[438,479] value="dropped: on the element that carries them"
      childNodes[12]: Text[483,484] value="\n"
      childNodes[13]: Element[484,535] name="table" name[485,490] content[491,527] startTag[484,491] endTag[527,535]
        childNodes: Element[491,535] name="tbody" name[492,494] content[495,535]
          childNodes: Element[491,535] name="tr" name[492,494] content[495,535] startTag[491,495]
            childNodes: Element[495,535] name="td" name[496,498] content[510,535] startTag[495,510]
              attributes: Attribute[499,509] name="headers" name[499,506] value[508,508]
              childNodes: Text[510,527] value="dropped: here too"
      childNodes[14]: Text[535,536] value="\n"
      childNodes[15]: Element[536,637] name="x-foo" name[537,542] content[590,629] startTag[536,590] endTag[629,637]
        attributes[0]: Attribute[543,549] name="rel" name[543,546] value[548,548]
        attributes[1]: Attribute[550,557] name="ping" name[550,554] value[556,556]
        attributes[2]: Attribute[558,568] name="headers" name[558,565] value[567,567]
        attributes[3]: Attribute[569,580] name="blocking" name[569,577] value[579,579]
        attributes[4]: Attribute[581,589] name="sizes" name[581,586] value[588,588]
        childNodes: Text[590,629] value="kept: none of these are the spec's here"
      childNodes[16]: Text[637,638] value="\n"
      childNodes[17]: Element[638,718] name="div" name[639,642] content[657,712] startTag[638,657] endTag[712,718]
        attributes[0]: Attribute[643,649] name="rel" name[643,646] value[648,648]
        attributes[1]: Attribute[650,656] name="for" name[650,653] value[655,655]
        childNodes: Text[657,712] value="kept: an author attribute, whatever a script reads back"
      childNodes[18]: Text[718,719] value="\n"
      childNodes[19]: Element[719,788] name="label" name[720,725] content[733,780] startTag[719,733] endTag[780,788]
        attributes: Attribute[726,732] name="for" name[726,729] value[731,731]
        childNodes: Text[733,780] value="kept: one id on a label, and an id may be empty"
      childNodes[20]: Text[788,789] value="\n"
      childNodes[21]: Element[789,846] name="output" name[790,796] content[804,837] startTag[789,804] endTag[837,846]
        attributes: Attribute[797,803] name="for" name[797,800] value[802,802]
        childNodes: Text[804,837] value="dropped: a token list on this one"
      childNodes[22]: Text[846,847] value="\n"
      childNodes[23]: Element[847,888] name="iframe" name[848,854] content[879,879] startTag[847,879] endTag[879,888]
        attributes[0]: Attribute[855,865] name="sandbox" name[855,862] value[864,864]
        attributes[1]: Attribute[866,878] name="src" value="x.html" name[866,869] value[871,877]
      childNodes[24]: Text[888,889] value="\n"
      childNodes[25]: Element[889,972] name="div" name[890,893] content[920,966] startTag[889,920] endTag[966,972]
        attributes[0]: Attribute[894,904] name="onclick" name[894,901] value[903,903]
        attributes[1]: Attribute[905,919] name="onmouseover" name[905,916] value[918,918]
        childNodes: Text[920,966] value="kept: an empty handler still reads back as one"
      childNodes[26]: Text[972,973] value="\n"
      childNodes[27]: Element[973,1038] name="div" name[974,977] content[1010,1032] startTag[973,1010] endTag[1032,1038]
        attributes[0]: Attribute[978,987] name="data-x" name[978,984] value[986,986]
        attributes[1]: Attribute[988,1001] name="aria-label" name[988,998] value[1000,1000]
        attributes[2]: Attribute[1002,1009] name="role" name[1002,1006] value[1008,1008]
        childNodes: Text[1010,1032] value="kept: not in the table"
      childNodes[28]: Text[1038,1039] value="\n"
      childNodes[29]: Element[1039,1116] name="div" name[1040,1043] content[1089,1110] startTag[1039,1089] endTag[1110,1116]
        attributes[0]: Attribute[1044,1053] name="class" value="a" name[1044,1049] value[1051,1052]
        attributes[1]: Attribute[1054,1060] name="id" value="b" name[1054,1056] value[1058,1059]
        attributes[2]: Attribute[1061,1078] name="style" value="color:red" name[1061,1066] value[1068,1077]
        attributes[3]: Attribute[1079,1088] name="dir" value="rtl" name[1079,1082] value[1084,1087]
        childNodes: Text[1089,1110] value="kept: carries a value"
      childNodes[30]: Text[1116,1133] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>Empty attributes</title>
</head>
<body>
<div class="" id="" style="" dir="">dropped</div>
<div class="  " id="&#x20;">whitespace is empty too, however it is spelled</div>
<div class>valueless is the empty value</div>
<div title="" lang=""
      >kept: an empty value means something the spec does not give absence</div
    >
<div part="">dropped: an empty token list is no tokens</div>
<a href="x" rel="" ping="">dropped: on the element that carries them</a>
<table><tr><td headers="">dropped: here too</td></tr></table>
<x-foo rel="" ping="" headers="" blocking="" sizes=""
      >kept: none of these are the spec's here</x-foo
    >
<div rel="" for="">kept: an author attribute, whatever a script reads back</div>
<label for="">kept: one id on a label, and an id may be empty</label>
<output for="">dropped: a token list on this one</output>
<iframe sandbox="" src="x.html"></iframe>
<div onclick="" onmouseover=""
      >kept: an empty handler still reads back as one</div
    >
<div data-x="" aria-label="" role="">kept: not in the table</div>
<div class="a" id="b" style="color:red" dir="rtl">kept: carries a value</div>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Empty attributes</title></head><body>
<div class id style dir>dropped</div>
<div class id=" ">whitespace is empty too, however it is spelled</div>
<div class>valueless is the empty value</div>
<div title lang>kept: an empty value means something the spec does not give absence</div>
<div part>dropped: an empty token list is no tokens</div>
<a href=x rel ping>dropped: on the element that carries them</a>
<table><tr><td headers>dropped: here too</table>
<x-foo rel ping headers blocking sizes>kept: none of these are the spec's here</x-foo>
<div rel for>kept: an author attribute, whatever a script reads back</div>
<label for>kept: one id on a label, and an id may be empty</label>
<output for>dropped: a token list on this one</output>
<iframe sandbox src=x.html></iframe>
<div onclick onmouseover>kept: an empty handler still reads back as one</div>
<div data-x aria-label role>kept: not in the table</div>
<div class=a id=b style=color:red dir=rtl>kept: carries a value</div>


</body></html>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<!doctype html><head><title>Empty attributes</title></head><body>
<div>dropped</div>
<div>whitespace is empty too, however it is spelled</div>
<div>valueless is the empty value</div>
<div title lang>kept: an empty value means something the spec does not give absence</div>
<div>dropped: an empty token list is no tokens</div>
<a href=x>dropped: on the element that carries them</a>
<table><tr><td>dropped: here too</table>
<x-foo rel ping headers blocking sizes>kept: none of these are the spec's here</x-foo>
<div rel for>kept: an author attribute, whatever a script reads back</div>
<label for>kept: one id on a label, and an id may be empty</label>
<output>dropped: a token list on this one</output>
<iframe sandbox src=x.html></iframe>
<div onclick onmouseover>kept: an empty handler still reads back as one</div>
<div data-x aria-label role>kept: not in the table</div>
<div class=a id=b style=color:red dir=rtl>kept: carries a value</div>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Empty attributes</title>
</head>
<body>
<div class="" id="" style="" dir="">dropped</div>
<div class="  " id="&#x20;">whitespace is empty too, however it is spelled</div>
<div class>valueless is the empty value</div>
<div title="" lang="">kept: an empty value means something the spec does not give absence</div>
<div part="">dropped: an empty token list is no tokens</div>
<a href="x" rel="" ping="">dropped: on the element that carries them</a>
<table><tr><td headers="">dropped: here too</table>
<x-foo rel="" ping="" headers="" blocking="" sizes="">kept: none of these are the spec's here</x-foo>
<div rel="" for="">kept: an author attribute, whatever a script reads back</div>
<label for="">kept: one id on a label, and an id may be empty</label>
<output for="">dropped: a token list on this one</output>
<iframe sandbox="" src="x.html"></iframe>
<div onclick="" onmouseover="">kept: an empty handler still reads back as one</div>
<div data-x="" aria-label="" role="">kept: not in the table</div>
<div class="a" id="b" style="color:red" dir="rtl">kept: carries a value</div>
</body>
</html>

```
