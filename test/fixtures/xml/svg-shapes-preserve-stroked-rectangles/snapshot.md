## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,43] attr[49,50|52,53|51,52|53,54]" attr[55,56|58,59|57,58|59,60]" attr[61,66|68,69|67,68|69,70]" attr[71,77|79,80|78,79|80,81]" attr[82,86|88,91|87,88|91,92]" attr[93,99|101,105|100,101|105,106]" open[43,108|44,48|106,107]/ text[108,111] attr[114,120|122,126|121,122|126,127]" open[111,128|112,113] text[128,133] attr[139,140|142,143|141,142|143,144]" attr[145,146|148,149|147,148|149,150]" attr[151,156|158,159|157,158|159,160]" attr[161,167|169,170|168,169|170,171]" attr[172,176|178,181|177,178|181,182]" open[133,184|134,138|182,183]/ text[184,189] attr[195,196|198,200|197,198|200,201]" attr[202,203|205,206|204,205|206,207]" attr[208,213|215,216|214,215|216,217]" attr[218,224|226,227|225,226|227,228]" attr[229,233|235,238|234,235|238,239]" attr[240,246|248,252|247,248|252,253]" open[189,255|190,194|253,254]/ text[255,258] close[258,262|260,261] text[262,265] attr[271,272|274,276|273,274|276,277]" attr[278,279|281,282|280,281|282,283]" attr[284,289|291,292|290,291|292,293]" attr[294,300|302,303|301,302|303,304]" attr[305,309|311,314|310,311|314,315]" open[265,317|266,270|315,316]/ text[317,320] attr[323,328|330,365|329,330|365,366]" open[320,367|321,322] text[367,372] attr[378,379|381,383|380,381|383,384]" attr[385,386|388,389|387,388|389,390]" attr[391,396|398,399|397,398|399,400]" attr[401,407|409,410|408,409|410,411]" attr[412,416|418,421|417,418|421,422]" open[372,424|373,377|422,423]/ text[424,427] close[427,431|429,430] text[431,432] close[432,438|434,437] text[438,439] end=439
```

## parses: tree

```
Document[0,439]
  childNodes: Element[0,438] name="svg" name[1,4] content[40,432] startTag[0,40] endTag[432,438]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,43] value="\n  "
    childNodes[1]: Element[43,108] name="rect" selfClosing name[44,48] content[108,108] startTag[43,108]
      attributes[0]: Attribute[49,54] name="x" value="0" name[49,50] value[52,53]
      attributes[1]: Attribute[55,60] name="y" value="0" name[55,56] value[58,59]
      attributes[2]: Attribute[61,70] name="width" value="4" name[61,66] value[68,69]
      attributes[3]: Attribute[71,81] name="height" value="4" name[71,77] value[79,80]
      attributes[4]: Attribute[82,92] name="fill" value="red" name[82,86] value[88,91]
      attributes[5]: Attribute[93,106] name="stroke" value="blue" name[93,99] value[101,105]
    childNodes[2]: Text[108,111] value="\n  "
    childNodes[3]: Element[111,262] name="g" name[112,113] content[128,258] startTag[111,128] endTag[258,262]
      attributes: Attribute[114,127] name="stroke" value="blue" name[114,120] value[122,126]
      childNodes[0]: Text[128,133] value="\n    "
      childNodes[1]: Element[133,184] name="rect" selfClosing name[134,138] content[184,184] startTag[133,184]
        attributes[0]: Attribute[139,144] name="x" value="8" name[139,140] value[142,143]
        attributes[1]: Attribute[145,150] name="y" value="0" name[145,146] value[148,149]
        attributes[2]: Attribute[151,160] name="width" value="4" name[151,156] value[158,159]
        attributes[3]: Attribute[161,171] name="height" value="4" name[161,167] value[169,170]
        attributes[4]: Attribute[172,182] name="fill" value="red" name[172,176] value[178,181]
      childNodes[2]: Text[184,189] value="\n    "
      childNodes[3]: Element[189,255] name="rect" selfClosing name[190,194] content[255,255] startTag[189,255]
        attributes[0]: Attribute[195,201] name="x" value="16" name[195,196] value[198,200]
        attributes[1]: Attribute[202,207] name="y" value="0" name[202,203] value[205,206]
        attributes[2]: Attribute[208,217] name="width" value="4" name[208,213] value[215,216]
        attributes[3]: Attribute[218,228] name="height" value="4" name[218,224] value[226,227]
        attributes[4]: Attribute[229,239] name="fill" value="red" name[229,233] value[235,238]
        attributes[5]: Attribute[240,253] name="stroke" value="none" name[240,246] value[248,252]
      childNodes[4]: Text[255,258] value="\n  "
    childNodes[4]: Text[262,265] value="\n  "
    childNodes[5]: Element[265,317] name="rect" selfClosing name[266,270] content[317,317] startTag[265,317]
      attributes[0]: Attribute[271,277] name="x" value="24" name[271,272] value[274,276]
      attributes[1]: Attribute[278,283] name="y" value="0" name[278,279] value[281,282]
      attributes[2]: Attribute[284,293] name="width" value="4" name[284,289] value[291,292]
      attributes[3]: Attribute[294,304] name="height" value="4" name[294,300] value[302,303]
      attributes[4]: Attribute[305,315] name="fill" value="red" name[305,309] value[311,314]
    childNodes[6]: Text[317,320] value="\n  "
    childNodes[7]: Element[320,431] name="g" name[321,322] content[367,427] startTag[320,367] endTag[427,431]
      attributes: Attribute[323,366] name="style" value="--color: blue; stroke: var(--color)" name[323,328] value[330,365]
      childNodes[0]: Text[367,372] value="\n    "
      childNodes[1]: Element[372,424] name="rect" selfClosing name[373,377] content[424,424] startTag[372,424]
        attributes[0]: Attribute[378,384] name="x" value="32" name[378,379] value[381,383]
        attributes[1]: Attribute[385,390] name="y" value="0" name[385,386] value[388,389]
        attributes[2]: Attribute[391,400] name="width" value="4" name[391,396] value[398,399]
        attributes[3]: Attribute[401,411] name="height" value="4" name[401,407] value[409,410]
        attributes[4]: Attribute[412,422] name="fill" value="red" name[412,416] value[418,421]
      childNodes[2]: Text[424,427] value="\n  "
    childNodes[8]: Text[431,432] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="4" height="4" fill="red" stroke="blue"/>
  <g stroke="blue">
    <rect x="8" y="0" width="4" height="4" fill="red"/>
    <rect x="16" y="0" width="4" height="4" fill="red" stroke="none"/>
  </g>
  <rect x="24" y="0" width="4" height="4" fill="red"/>
  <g style="--color: blue; stroke: var(--color)">
    <rect x="32" y="0" width="4" height="4" fill="red"/>
  </g>
</svg>
```

## prints {"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="4" height="4" fill="red" stroke="blue"/>
  <g stroke="blue">
    <rect x="8" y="0" width="4" height="4" fill="red"/>
    <path d="M16 0H20V4H16z" fill="red" stroke="none"/>
  </g>
  <path d="M24 0H28V4H24z" fill="red"/>
  <g style="--color: blue; stroke: var(--color)">
    <rect x="32" y="0" width="4" height="4" fill="red"/>
  </g>
</svg>
```

## prints {"mode":"minify","convertSvgShapes":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="4" height="4" fill="red" stroke="blue"/>
  <g stroke="blue">
    <rect x="8" y="0" width="4" height="4" fill="red"/>
    <path d="M16 0h4v4h-4" fill="red" stroke="none"/>
  </g>
  <path d="M24 0h4v4h-4" fill="red"/>
  <g style="--color: blue; stroke: var(--color)">
    <rect x="32" y="0" width="4" height="4" fill="red"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="4" height="4" fill="red" stroke="blue"/>
  <g stroke="blue">
    <rect x="8" y="0" width="4" height="4" fill="red"/>
    <rect x="16" y="0" width="4" height="4" fill="red" stroke="none"/>
  </g>
  <rect x="24" y="0" width="4" height="4" fill="red"/>
  <g style="--color: blue; stroke: var(--color)">
    <rect x="32" y="0" width="4" height="4" fill="red"/>
  </g>
</svg>

```
