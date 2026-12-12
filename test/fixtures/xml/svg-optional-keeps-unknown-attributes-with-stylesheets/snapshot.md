## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,72] close[72,80|74,79] text[80,82] attr[88,93|95,96|94,95|96,97]" attr[98,104|106,107|105,106|107,108]" attr[109,116|118,119|117,118|119,120]" open[82,122|83,87|120,121]/ text[122,124] attr[130,135|137,138|136,137|138,139]" attr[140,146|148,149|147,148|149,150]" attr[151,158|160,164|159,160|164,165]" open[124,167|125,129|165,166]/ text[167,168] close[168,174|170,173] text[174,175] end=175
```

## parses: tree

```
Document[0,175]
  childNodes: Element[0,174] name="svg" name[1,4] content[40,168] startTag[0,40] endTag[168,174]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,80] name="style" name[43,48] content[49,72] startTag[42,49] endTag[72,80]
      childNodes: Text[49,72] value="[made-up] { fill: red }"
    childNodes[2]: Text[80,82] value="\n\t"
    childNodes[3]: Element[82,122] name="rect" selfClosing name[83,87] content[122,122] startTag[82,122]
      attributes[0]: Attribute[88,97] name="width" value="1" name[88,93] value[95,96]
      attributes[1]: Attribute[98,108] name="height" value="1" name[98,104] value[106,107]
      attributes[2]: Attribute[109,120] name="made-up" value="1" name[109,116] value[118,119]
    childNodes[4]: Text[122,124] value="\n\t"
    childNodes[5]: Element[124,167] name="rect" selfClosing name[125,129] content[167,167] startTag[124,167]
      attributes[0]: Attribute[130,139] name="width" value="1" name[130,135] value[137,138]
      attributes[1]: Attribute[140,150] name="height" value="1" name[140,146] value[148,149]
      attributes[2]: Attribute[151,165] name="onclick" value="go()" name[151,158] value[160,164]
    childNodes[6]: Text[167,168] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>[made-up] { fill: red }</style>
	<rect width="1" height="1" made-up="1"/>
	<rect width="1" height="1" onclick="go()"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeUnknownSvgAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>[made-up] { fill: red }</style><rect width="1" height="1" made-up="1"/><rect width="1" height="1" onclick="go()"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>[made-up] { fill: red }</style>
	<rect width="1" height="1" made-up="1"/>
	<rect width="1" height="1" onclick="go()"/>
</svg>

```
