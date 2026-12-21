## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" open[31,71|32,35] attr[77,78|80,109|79,80|109,110]" attr[111,113|115,122|114,115|122,123]" attr[124,130|132,152|131,132|152,153]" open[71,154|72,76] text[154,155] attr[162,164|166,209|165,166|209,210]" open[155,211|156,161] text[211,213] close[213,221|215,220] close[221,228|223,227] open[228,236|229,235] attr[252,264|266,273|265,266|273,274]" open[236,276|237,251|274,275]/ attr[291,297|299,322|298,299|322,323]" open[276,325|277,290|323,324]/ close[325,334|327,333] attr[340,346|348,357|347,348|357,358]" open[334,360|335,339|358,359]/ close[360,366|362,365] end=366
```

## parses: tree

```
Document[0,366]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,366] name="svg" name[32,35] content[71,360] startTag[31,71] endTag[360,366]
    attributes: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    childNodes[0]: Element[71,228] name="text" name[72,76] content[154,221] startTag[71,154] endTag[221,228]
      attributes[0]: Attribute[77,110] name="x" value="+001.500px, 0002.00em 0003.0%" name[77,78] value[80,109]
      attributes[1]: Attribute[111,123] name="dy" value="+000.50" name[111,113] value[115,122]
      attributes[2]: Attribute[124,153] name="rotate" value="000.0,090.0, -000.00" name[124,130] value[132,152]
      childNodes[0]: Text[154,155] value="A"
      childNodes[1]: Element[155,221] name="tspan" name[156,161] content[211,213] startTag[155,211] endTag[213,221]
        attributes: Attribute[162,210] name="dx" value="9007199254740993 .123456789123456789 1e-400" name[162,164] value[166,209]
        childNodes: Text[211,213] value="BC"
    childNodes[1]: Element[228,334] name="filter" name[229,235] content[236,325] startTag[228,236] endTag[325,334]
      childNodes[0]: Element[236,276] name="feGaussianBlur" selfClosing name[237,251] content[276,276] startTag[236,276]
        attributes: Attribute[252,274] name="stdDeviation" value="+002.00" name[252,264] value[266,273]
      childNodes[1]: Element[276,325] name="feColorMatrix" selfClosing name[277,290] content[325,325] startTag[276,325]
        attributes: Attribute[291,323] name="values" value="+001.00,000.00, -000.00" name[291,297] value[299,322]
    childNodes[2]: Element[334,360] name="stop" selfClosing name[335,339] content[360,360] startTag[334,360]
      attributes: Attribute[340,358] name="offset" value="+0050.00%" name[340,346] value[348,357]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><text
  x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00"
>A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```
