## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,78|48,49|78,79]" attr[80,82|84,91|83,84|91,92]" attr[93,99|101,121|100,101|121,122]" open[40,123|41,45] text[123,124] attr[131,133|135,178|134,135|178,179]" open[124,180|125,130] text[180,182] close[182,190|184,189] close[190,197|192,196] open[197,205|198,204] attr[221,233|235,242|234,235|242,243]" open[205,245|206,220|243,244]/ attr[260,266|268,291|267,268|291,292]" open[245,294|246,259|292,293]/ close[294,303|296,302] attr[309,315|317,326|316,317|326,327]" open[303,329|304,308|327,328]/ close[329,335|331,334] end=335
```

## parses: tree

```
Document[0,335]
  childNodes: Element[0,335] name="svg" name[1,4] content[40,329] startTag[0,40] endTag[329,335]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,197] name="text" name[41,45] content[123,190] startTag[40,123] endTag[190,197]
      attributes[0]: Attribute[46,79] name="x" value="+001.500px, 0002.00em 0003.0%" name[46,47] value[49,78]
      attributes[1]: Attribute[80,92] name="dy" value="+000.50" name[80,82] value[84,91]
      attributes[2]: Attribute[93,122] name="rotate" value="000.0,090.0, -000.00" name[93,99] value[101,121]
      childNodes[0]: Text[123,124] value="A"
      childNodes[1]: Element[124,190] name="tspan" name[125,130] content[180,182] startTag[124,180] endTag[182,190]
        attributes: Attribute[131,179] name="dx" value="9007199254740993 .123456789123456789 1e-400" name[131,133] value[135,178]
        childNodes: Text[180,182] value="BC"
    childNodes[1]: Element[197,303] name="filter" name[198,204] content[205,294] startTag[197,205] endTag[294,303]
      childNodes[0]: Element[205,245] name="feGaussianBlur" selfClosing name[206,220] content[245,245] startTag[205,245]
        attributes: Attribute[221,243] name="stdDeviation" value="+002.00" name[221,233] value[235,242]
      childNodes[1]: Element[245,294] name="feColorMatrix" selfClosing name[246,259] content[294,294] startTag[245,294]
        attributes: Attribute[260,292] name="values" value="+001.00,000.00, -000.00" name[260,266] value[268,291]
    childNodes[2]: Element[303,329] name="stop" selfClosing name[304,308] content[329,329] startTag[303,329]
      attributes: Attribute[309,327] name="offset" value="+0050.00%" name[309,315] value[317,326]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text
  x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00"
>A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text x="+001.500px, 0002.00em 0003.0%" dy="+000.50" rotate="000.0,090.0, -000.00">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="+002.00"/><feColorMatrix values="+001.00,000.00, -000.00"/></filter><stop offset="+0050.00%"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text x="1.5 2em 3%" dy=".5" rotate="0 90 -0">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="2"/><feColorMatrix values="1 0 -0"/></filter><stop offset="50%"/></svg>
```

## prints {"mode":"minify","xml":false,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns=http://www.w3.org/2000/svg><text x="1.5 2em 3%" dy=.5 rotate="0 90 -0">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation=2 /><feColorMatrix values="1 0 -0"/></filter><stop offset=50% /></svg>
```
