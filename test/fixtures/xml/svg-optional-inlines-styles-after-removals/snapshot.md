## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,116] close[116,124|118,123] text[124,126] open[126,129|127,128] attr[135,140|142,146|141,142|146,147]" attr[148,153|155,156|154,155|156,157]" attr[158,164|166,167|165,166|167,168]" open[129,170|130,134|168,169]/ attr[176,177|179,185|178,179|185,186]" open[170,188|171,175|186,187]/ close[188,192|190,191] text[192,193] close[193,199|195,198] text[199,200] end=200
```

## parses: tree

```
Document[0,200]
  childNodes: Element[0,199] name="svg" name[1,4] content[40,193] startTag[0,40] endTag[193,199]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,124] name="style" name[43,48] content[49,116] startTag[42,49] endTag[116,124]
      childNodes: Text[49,116] value="g > path:first-child { fill: red } svg:first-child { stroke: blue }"
    childNodes[2]: Text[124,126] value="\n\t"
    childNodes[3]: Element[126,192] name="g" name[127,128] content[129,188] startTag[126,129] endTag[188,192]
      childNodes[0]: Element[129,170] name="rect" selfClosing name[130,134] content[170,170] startTag[129,170]
        attributes[0]: Attribute[135,147] name="class" value="drop" name[135,140] value[142,146]
        attributes[1]: Attribute[148,157] name="width" value="1" name[148,153] value[155,156]
        attributes[2]: Attribute[158,168] name="height" value="1" name[158,164] value[166,167]
      childNodes[1]: Element[170,188] name="path" selfClosing name[171,175] content[188,188] startTag[170,188]
        attributes: Attribute[176,186] name="d" value="M0 0h1" name[176,177] value[179,185]
    childNodes[4]: Text[192,193] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>g > path:first-child { fill: red } svg:first-child { stroke: blue }</style>
	<g><rect class="drop" width="1" height="1"/><path d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true,"removeSvgElements":{"class":["drop"]}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" style="stroke:blue"><g><path d="M0 0h1" style="fill:red"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>g > path:first-child { fill: red } svg:first-child { stroke: blue }</style>
	<g><rect class="drop" width="1" height="1"/><path d="M0 0h1"/></g>
</svg>

```
