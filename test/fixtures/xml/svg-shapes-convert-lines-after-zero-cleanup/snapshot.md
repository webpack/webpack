## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,50|52,53|51,52|53,54]" attr[55,57|59,61|58,59|61,62]" attr[63,65|67,69|66,67|69,70]" attr[71,73|75,77|74,75|77,78]" attr[79,85|87,90|86,87|90,91]" open[42,93|43,47|91,92]/ text[93,95] attr[101,103|105,106|104,105|106,107]" attr[108,110|112,113|111,112|113,114]" attr[115,117|119,120|118,119|120,121]" attr[122,124|126,127|125,126|127,128]" attr[129,135|137,140|136,137|140,141]" open[95,143|96,100|141,142]/ text[143,145] attr[155,161|163,177|162,163|177,178]" attr[179,185|187,190|186,187|190,191]" open[145,193|146,154|191,192]/ text[193,194] close[194,200|196,199] text[200,201] end=201
```

## parses: tree

```
Document[0,201]
  childNodes: Element[0,200] name="svg" name[1,4] content[40,194] startTag[0,40] endTag[194,200]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,93] name="line" selfClosing name[43,47] content[93,93] startTag[42,93]
      attributes[0]: Attribute[48,54] name="x1" value="0" name[48,50] value[52,53]
      attributes[1]: Attribute[55,62] name="y1" value="10" name[55,57] value[59,61]
      attributes[2]: Attribute[63,70] name="x2" value="20" name[63,65] value[67,69]
      attributes[3]: Attribute[71,78] name="y2" value="10" name[71,73] value[75,77]
      attributes[4]: Attribute[79,91] name="stroke" value="red" name[79,85] value[87,90]
    childNodes[2]: Text[93,95] value="\n\t"
    childNodes[3]: Element[95,143] name="line" selfClosing name[96,100] content[143,143] startTag[95,143]
      attributes[0]: Attribute[101,107] name="x1" value="0" name[101,103] value[105,106]
      attributes[1]: Attribute[108,114] name="y1" value="0" name[108,110] value[112,113]
      attributes[2]: Attribute[115,121] name="x2" value="0" name[115,117] value[119,120]
      attributes[3]: Attribute[122,128] name="y2" value="0" name[122,124] value[126,127]
      attributes[4]: Attribute[129,141] name="stroke" value="red" name[129,135] value[137,140]
    childNodes[4]: Text[143,145] value="\n\t"
    childNodes[5]: Element[145,193] name="polyline" selfClosing name[146,154] content[193,193] startTag[145,193]
      attributes[0]: Attribute[155,178] name="points" value="0 0 10 10 20 0" name[155,161] value[163,177]
      attributes[1]: Attribute[179,191] name="stroke" value="red" name[179,185] value[187,190]
    childNodes[6]: Text[193,194] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<line x1="0" y1="10" x2="20" y2="10" stroke="red"/>
	<line x1="0" y1="0" x2="0" y2="0" stroke="red"/>
	<polyline points="0 0 10 10 20 0" stroke="red"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true,"convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke="red" d="M0 10H20"/><line stroke="red"/><path stroke="red" d="M0 0 10 10 20 0"/></svg>
```

## prints {"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 10H20" stroke="red"/>
	<path d="M0 0V0" stroke="red"/>
	<path d="M0 0 10 10 20 0" stroke="red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<line x1="0" y1="10" x2="20" y2="10" stroke="red"/>
	<line x1="0" y1="0" x2="0" y2="0" stroke="red"/>
	<polyline points="0 0 10 10 20 0" stroke="red"/>
</svg>

```
