## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,81|46,47|81,82]" open[0,83|1,4] text[83,85] attr[88,93|95,142|94,95|142,143]" open[85,144|86,87] attr[150,155|157,158|156,157|158,159]" attr[160,166|168,169|167,168|169,170]" open[144,172|145,149|170,171]/ close[172,176|174,175] text[176,178] attr[181,186|188,231|187,188|231,232]" open[178,233|179,180] attr[239,244|246,247|245,246|247,248]" attr[249,255|257,258|256,257|258,259]" open[233,261|234,238|259,260]/ close[261,265|263,264] text[265,266] close[266,272|268,271] text[272,273] end=273
```

## parses: tree

```
Document[0,273]
  childNodes: Element[0,272] name="svg" name[1,4] content[83,266] startTag[0,83] endTag[266,272]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="style" value="enable-background:new 0 0 100 100;" name[40,45] value[47,81]
    childNodes[0]: Text[83,85] value="\n\t"
    childNodes[1]: Element[85,176] name="g" name[86,87] content[144,172] startTag[85,144] endTag[172,176]
      attributes: Attribute[88,143] name="style" value="fill : red ; Enable-Background: new; opacity:.5" name[88,93] value[95,142]
      childNodes: Element[144,172] name="rect" selfClosing name[145,149] content[172,172] startTag[144,172]
        attributes[0]: Attribute[150,159] name="width" value="1" name[150,155] value[157,158]
        attributes[1]: Attribute[160,170] name="height" value="1" name[160,166] value[168,169]
    childNodes[2]: Text[176,178] value="\n\t"
    childNodes[3]: Element[178,265] name="g" name[179,180] content[233,261] startTag[178,233] endTag[261,265]
      attributes: Attribute[181,232] name="style" value="enable-background:new !important;opacity:.5" name[181,186] value[188,231]
      childNodes: Element[233,261] name="rect" selfClosing name[234,238] content[261,261] startTag[233,261]
        attributes[0]: Attribute[239,248] name="width" value="1" name[239,244] value[246,247]
        attributes[1]: Attribute[249,259] name="height" value="1" name[249,255] value[257,258]
    childNodes[4]: Text[265,266] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100;"
>
	<g style="fill : red ; Enable-Background: new; opacity:.5"><rect width="1" height="1"/></g>
	<g style="enable-background:new !important;opacity:.5"><rect width="1" height="1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="fill:red;opacity:.5"><rect width="1" height="1"/></g><g style="enable-background:new!important;opacity:.5"><rect width="1" height="1"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100;">
	<g style="fill : red ; Enable-Background: new; opacity:.5"><rect width="1" height="1"/></g>
	<g style="enable-background:new !important;opacity:.5"><rect width="1" height="1"/></g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="enable-background:new 0 0 100 100;">
	<g style="fill : red ; Enable-Background: new; opacity:.5"><rect width="1" height="1"/></g>
	<g style="enable-background:new !important;opacity:.5"><rect width="1" height="1"/></g>
</svg>

```
