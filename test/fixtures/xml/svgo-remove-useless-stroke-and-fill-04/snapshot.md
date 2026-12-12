## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,68] open[68,74|69,73] text[74,79] attr[87,89|91,101|90,91|101,102]" open[79,103|80,86] text[103,110] attr[116,121|123,126|122,123|126,127]" attr[128,134|136,139|135,136|139,140]" attr[141,145|147,151|146,147|151,152]" open[110,155|111,115|153,154]/ text[155,160] close[160,169|162,168] text[169,172] close[172,179|174,178] text[179,182] attr[188,190|192,195|191,192|195,196]" attr[197,199|201,204|200,201|204,205]" attr[206,208|210,213|209,210|213,214]" attr[215,217|219,222|218,219|222,223]" attr[224,230|232,235|231,232|235,236]" attr[237,249|251,253|250,251|253,254]" attr[255,265|267,283|266,267|283,284]" open[182,287|183,187|285,286]/ text[287,290] attr[296,298|300,303|299,300|303,304]" attr[305,307|309,312|308,309|312,313]" attr[314,316|318,321|317,318|321,322]" attr[323,325|327,330|326,327|330,331]" attr[332,338|340,343|339,340|343,344]" attr[345,357|359,360|358,359|360,361]" attr[362,372|374,390|373,374|390,391]" open[290,394|291,295|392,393]/ text[394,395] close[395,401|397,400] text[401,402] end=402
```

## parses: tree

```
Document[0,402]
  childNodes: Element[0,401] name="svg" name[1,4] content[65,395] startTag[0,65] endTag[395,401]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,179] name="defs" name[69,73] content[74,172] startTag[68,74] endTag[172,179]
      childNodes[0]: Text[74,79] value="\n    "
      childNodes[1]: Element[79,169] name="marker" name[80,86] content[103,160] startTag[79,103] endTag[160,169]
        attributes: Attribute[87,102] name="id" value="testMarker" name[87,89] value[91,101]
        childNodes[0]: Text[103,110] value="\n      "
        childNodes[1]: Element[110,155] name="rect" selfClosing name[111,115] content[155,155] startTag[110,155]
          attributes[0]: Attribute[116,127] name="width" value="100" name[116,121] value[123,126]
          attributes[1]: Attribute[128,140] name="height" value="100" name[128,134] value[136,139]
          attributes[2]: Attribute[141,152] name="fill" value="blue" name[141,145] value[147,151]
        childNodes[2]: Text[155,160] value="\n    "
      childNodes[2]: Text[169,172] value="\n  "
    childNodes[2]: Text[179,182] value="\n  "
    childNodes[3]: Element[182,287] name="line" selfClosing name[183,187] content[287,287] startTag[182,287]
      attributes[0]: Attribute[188,196] name="x1" value="150" name[188,190] value[192,195]
      attributes[1]: Attribute[197,205] name="y1" value="150" name[197,199] value[201,204]
      attributes[2]: Attribute[206,214] name="x2" value="165" name[206,208] value[210,213]
      attributes[3]: Attribute[215,223] name="y2" value="150" name[215,217] value[219,222]
      attributes[4]: Attribute[224,236] name="stroke" value="red" name[224,230] value[232,235]
      attributes[5]: Attribute[237,254] name="stroke-width" value="25" name[237,249] value[251,253]
      attributes[6]: Attribute[255,284] name="marker-end" value="url(#testMarker)" name[255,265] value[267,283]
    childNodes[4]: Text[287,290] value="\n  "
    childNodes[5]: Element[290,394] name="line" selfClosing name[291,295] content[394,394] startTag[290,394]
      attributes[0]: Attribute[296,304] name="x1" value="250" name[296,298] value[300,303]
      attributes[1]: Attribute[305,313] name="y1" value="250" name[305,307] value[309,312]
      attributes[2]: Attribute[314,322] name="x2" value="265" name[314,316] value[318,321]
      attributes[3]: Attribute[323,331] name="y2" value="250" name[323,325] value[327,330]
      attributes[4]: Attribute[332,344] name="stroke" value="red" name[332,338] value[340,343]
      attributes[5]: Attribute[345,361] name="stroke-width" value="0" name[345,357] value[359,360]
      attributes[6]: Attribute[362,391] name="marker-end" value="url(#testMarker)" name[362,372] value[374,390]
    childNodes[6]: Text[394,395] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="testMarker">
      <rect width="100" height="100" fill="blue"/>
    </marker>
  </defs>
  <line
  x1="150" y1="150" x2="165" y2="150" stroke="red" stroke-width="25"
  marker-end="url(#testMarker)"
/>
  <line
  x1="250" y1="250" x2="265" y2="250" stroke="red" stroke-width="0"
  marker-end="url(#testMarker)"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="testMarker">
      <rect width="100" height="100" fill="blue"/>
    </marker>
  </defs>
  <line x1="150" y1="150" x2="165" y2="150" stroke="red" stroke-width="25" marker-end="url(#testMarker)"/>
  <line x1="250" y1="250" x2="265" y2="250" stroke="red" stroke-width="0" marker-end="url(#testMarker)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg"><marker id="testMarker"><rect height="100" width="100" fill="blue"/></marker><path d="M150 150h15" marker-end="url(#testMarker)" stroke="red" stroke-width="25"/><path d="M250 250h15" marker-end="url(#testMarker)" stroke="red" stroke-width="0"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="testMarker">
      <rect width="100" height="100" fill="blue" />
    </marker>
  </defs>
  <line x1="150" y1="150" x2="165" y2="150" stroke="red" stroke-width="25" marker-end="url(#testMarker)" />
  <line x1="250" y1="250" x2="265" y2="250" stroke="red" stroke-width="0" marker-end="url(#testMarker)" />
</svg>

```
