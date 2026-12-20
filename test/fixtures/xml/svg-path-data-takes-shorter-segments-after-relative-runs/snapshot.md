## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,69|50,51|69,70]" open[42,72|43,47|70,71]/ text[72,74] attr[80,81|83,119|82,83|119,120]" open[74,122|75,79|120,121]/ text[122,124] attr[130,131|133,159|132,133|159,160]" open[124,162|125,129|160,161]/ text[162,163] close[163,169|165,168] text[169,170] end=170
```

## parses: tree

```
Document[0,170]
  childNodes: Element[0,169] name="svg" name[1,4] content[40,163] startTag[0,40] endTag[163,169]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,72] name="path" selfClosing name[43,47] content[72,72] startTag[42,72]
      attributes: Attribute[48,70] name="d" value="M152 65V158H49V65z" name[48,49] value[51,69]
    childNodes[2]: Text[72,74] value="\n\t"
    childNodes[3]: Element[74,122] name="path" selfClosing name[75,79] content[122,122] startTag[74,122]
      attributes: Attribute[80,120] name="d" value="M32 4a4 4 0 00-4-4H8a4 4 0 01-4 4v28" name[80,81] value[83,119]
    childNodes[4]: Text[122,124] value="\n\t"
    childNodes[5]: Element[124,162] name="path" selfClosing name[125,129] content[162,162] startTag[124,162]
      attributes: Attribute[130,160] name="d" value="M 152 65 V 158 H 49 V 65 z" name[130,131] value[133,159]
    childNodes[6]: Text[162,163] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M152 65V158H49V65z"/>
	<path d="M32 4a4 4 0 00-4-4H8a4 4 0 01-4 4v28"/>
	<path d="M 152 65 V 158 H 49 V 65 z"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M152 65v93H49V65"/><path d="M32 4a4 4 0 00-4-4H8A4 4 0 014 4v28"/><path d="M152 65v93H49V65"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M152 65V158H49V65z"/>
	<path d="M32 4a4 4 0 00-4-4H8a4 4 0 01-4 4v28"/>
	<path d="M 152 65 V 158 H 49 V 65 z"/>
</svg>

```
