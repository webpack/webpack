## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,90|92,120|91,92|120,121]" attr[122,134|136,162|135,136|162,163]" open[0,164|1,4] text[164,167] attr[174,184|186,205|185,186|205,206]" open[167,207|168,173] text[207,212] attr[218,219|221,223|220,221|223,224]" open[212,225|213,217] text[225,240] close[240,247|242,246] text[247,250] close[250,258|252,257] text[258,261] attr[270,281|283,309|282,283|309,310]" attr[311,315|317,336|316,317|336,337]" open[261,338|262,269] text[338,343] attr[349,350|352,354|351,352|354,355]" open[343,356|344,348] text[356,379] close[379,386|381,385] text[386,389] close[389,399|391,398] text[399,402] attr[405,409|411,434|410,411|434,435]" open[402,436|403,404] text[436,441] attr[447,448|450,452|449,450|452,453]" open[441,454|442,446] text[454,457] close[457,464|459,463] text[464,467] close[467,471|469,470] text[471,474] attr[477,481|483,507|482,483|507,508]" open[474,509|475,476] text[509,514] attr[520,521|523,525|522,523|525,526]" open[514,527|515,519] text[527,536] close[536,543|538,542] text[543,546] close[546,550|548,549] text[550,553] attr[556,560|562,586|561,562|586,587]" open[553,588|554,555] text[588,593] attr[599,600|602,604|601,602|604,605]" open[593,606|594,598] text[606,621] close[621,628|623,627] text[628,631] close[631,635|633,634] text[635,638] attr[648,652|654,673|653,654|673,674]" open[638,675|639,647] text[675,680] attr[686,687|689,691|688,689|691,692]" open[680,693|681,685] text[693,706] close[706,713|708,712] text[713,716] close[716,727|718,726] text[727,728] close[728,734|730,733] text[734,735] end=735
```

## parses: tree

```
Document[0,735]
  childNodes: Element[0,734] name="svg" name[1,4] content[164,728] startTag[0,164] endTag[728,734]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,121] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[92,120]
    attributes[3]: Attribute[122,163] name="xmlns:custom" value="https://example.com/custom" name[122,134] value[136,162]
    childNodes[0]: Text[164,167] value="\n  "
    childNodes[1]: Element[167,258] name="svg:a" name[168,173] content[207,250] startTag[167,207] endTag[250,258]
      attributes: Attribute[174,206] name="xlink:href" value="javascript:alert(1)" name[174,184] value[186,205]
      childNodes[0]: Text[207,212] value="\n    "
      childNodes[1]: Element[212,247] name="text" name[213,217] content[225,240] startTag[212,225] endTag[240,247]
        attributes: Attribute[218,224] name="y" value="10" name[218,219] value[221,223]
        childNodes: Text[225,240] value="Prefixed anchor"
      childNodes[2]: Text[247,250] value="\n  "
    childNodes[2]: Text[258,261] value="\n  "
    childNodes[3]: Element[261,399] name="alias:a" name[262,269] content[338,389] startTag[261,338] endTag[389,399]
      attributes[0]: Attribute[270,310] name="xmlns:alias" value="http://www.w3.org/2000/svg" name[270,281] value[283,309]
      attributes[1]: Attribute[311,337] name="href" value="javascript:alert(1)" name[311,315] value[317,336]
      childNodes[0]: Text[338,343] value="\n    "
      childNodes[1]: Element[343,386] name="text" name[344,348] content[356,379] startTag[343,356] endTag[379,386]
        attributes: Attribute[349,355] name="y" value="20" name[349,350] value[352,354]
        childNodes: Text[356,379] value="Locally declared prefix"
      childNodes[2]: Text[386,389] value="\n  "
    childNodes[4]: Text[399,402] value="\n  "
    childNodes[5]: Element[402,471] name="a" name[403,404] content[436,467] startTag[402,436] endTag[467,471]
      attributes: Attribute[405,435] name="href" value="java\tscript:alert(1)" name[405,409] value[411,434]
      childNodes[0]: Text[436,441] value="\n    "
      childNodes[1]: Element[441,464] name="text" name[442,446] content[454,457] startTag[441,454] endTag[457,464]
        attributes: Attribute[447,453] name="y" value="30" name[447,448] value[450,452]
        childNodes: Text[454,457] value="Tab"
      childNodes[2]: Text[464,467] value="\n  "
    childNodes[6]: Text[471,474] value="\n  "
    childNodes[7]: Element[474,550] name="a" name[475,476] content[509,546] startTag[474,509] endTag[546,550]
      attributes: Attribute[477,508] name="href" value="java\nscript:alert(1)" name[477,481] value[483,507]
      childNodes[0]: Text[509,514] value="\n    "
      childNodes[1]: Element[514,543] name="text" name[515,519] content[527,536] startTag[514,527] endTag[536,543]
        attributes: Attribute[520,526] name="y" value="40" name[520,521] value[523,525]
        childNodes: Text[527,536] value="Line feed"
      childNodes[2]: Text[543,546] value="\n  "
    childNodes[8]: Text[550,553] value="\n  "
    childNodes[9]: Element[553,635] name="a" name[554,555] content[588,631] startTag[553,588] endTag[631,635]
      attributes: Attribute[556,587] name="href" value="java\rscript:alert(1)" name[556,560] value[562,586]
      childNodes[0]: Text[588,593] value="\n    "
      childNodes[1]: Element[593,628] name="text" name[594,598] content[606,621] startTag[593,606] endTag[621,628]
        attributes: Attribute[599,605] name="y" value="50" name[599,600] value[602,604]
        childNodes: Text[606,621] value="Carriage return"
      childNodes[2]: Text[628,631] value="\n  "
    childNodes[10]: Text[635,638] value="\n  "
    childNodes[11]: Element[638,727] name="custom:a" name[639,647] content[675,716] startTag[638,675] endTag[716,727]
      attributes: Attribute[648,674] name="href" value="javascript:alert(1)" name[648,652] value[654,673]
      childNodes[0]: Text[675,680] value="\n    "
      childNodes[1]: Element[680,713] name="text" name[681,685] content[693,706] startTag[680,693] endTag[706,713]
        attributes: Attribute[686,692] name="y" value="60" name[686,687] value[689,691]
        childNodes: Text[693,706] value="Custom anchor"
      childNodes[2]: Text[713,716] value="\n  "
    childNodes[12]: Text[727,728] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  xmlns:custom="https://example.com/custom"
>
  <svg:a xlink:href="javascript:alert(1)">
    <text y="10">Prefixed anchor</text>
  </svg:a>
  <alias:a xmlns:alias="http://www.w3.org/2000/svg" href="javascript:alert(1)">
    <text y="20">Locally declared prefix</text>
  </alias:a>
  <a href="java&#9;script:alert(1)">
    <text y="30">Tab</text>
  </a>
  <a href="java&#10;script:alert(1)">
    <text y="40">Line feed</text>
  </a>
  <a href="java&#13;script:alert(1)">
    <text y="50">Carriage return</text>
  </a>
  <custom:a href="javascript:alert(1)">
    <text y="60">Custom anchor</text>
  </custom:a>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:custom="https://example.com/custom" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><svg:a xlink:href="javascript:alert(1)"><text y="10">Prefixed anchor</text></svg:a><alias:a href="javascript:alert(1)" xmlns:alias="http://www.w3.org/2000/svg"><text y="20">Locally declared prefix</text></alias:a><a href="java&#9;script:alert(1)"><text y="30">Tab</text></a><a href="java&#10;script:alert(1)"><text y="40">Line feed</text></a><a href="java&#13;script:alert(1)"><text y="50">Carriage return</text></a><custom:a href="javascript:alert(1)">
    <text y="60">Custom anchor</text>
  </custom:a></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:custom="https://example.com/custom">
  <svg:a xlink:href="javascript:alert(1)">
    <text y="10">Prefixed anchor</text>
  </svg:a>
  <alias:a xmlns:alias="http://www.w3.org/2000/svg" href="javascript:alert(1)">
    <text y="20">Locally declared prefix</text>
  </alias:a>
  <a href="java&#9;script:alert(1)">
    <text y="30">Tab</text>
  </a>
  <a href="java&#10;script:alert(1)">
    <text y="40">Line feed</text>
  </a>
  <a href="java&#13;script:alert(1)">
    <text y="50">Carriage return</text>
  </a>
  <custom:a href="javascript:alert(1)">
    <text y="60">Custom anchor</text>
  </custom:a>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:custom="https://example.com/custom">
  <svg:a xlink:href="javascript:alert(1)">
    <text y="10">Prefixed anchor</text>
  </svg:a>
  <alias:a xmlns:alias="http://www.w3.org/2000/svg" href="javascript:alert(1)">
    <text y="20">Locally declared prefix</text>
  </alias:a>
  <a href="java&#9;script:alert(1)">
    <text y="30">Tab</text>
  </a>
  <a href="java&#10;script:alert(1)">
    <text y="40">Line feed</text>
  </a>
  <a href="java&#13;script:alert(1)">
    <text y="50">Carriage return</text>
  </a>
  <custom:a href="javascript:alert(1)">
    <text y="60">Custom anchor</text>
  </custom:a>
</svg>

```
