## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[50,52|54,55|53,54|55,56]" open[42,57|43,49] attr[65,66|68,69|67,68|69,70]" open[57,72|58,64|70,71]/ close[72,81|74,80] text[81,83] attr[89,90|92,105|91,92|105,106]" open[83,108|84,88|106,107]/ text[108,109] close[109,115|111,114] text[115,116] end=116
```

## parses: tree

```
Document[0,116]
  childNodes: Element[0,115] name="svg" name[1,4] content[40,109] startTag[0,40] endTag[109,115]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,81] name="marker" name[43,49] content[57,72] startTag[42,57] endTag[72,81]
      attributes: Attribute[50,56] name="id" value="m" name[50,52] value[54,55]
      childNodes: Element[57,72] name="circle" selfClosing name[58,64] content[72,72] startTag[57,72]
        attributes: Attribute[65,70] name="r" value="1" name[65,66] value[68,69]
    childNodes[2]: Text[81,83] value="\n\t"
    childNodes[3]: Element[83,108] name="path" selfClosing name[84,88] content[108,108] startTag[83,108]
      attributes: Attribute[89,106] name="d" value="M10 50 h10 10" name[89,90] value[92,105]
    childNodes[4]: Text[108,109] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<marker id="m"><circle r="1"/></marker>
	<path d="M10 50 h10 10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m"><circle r="1"/></marker><path d="M10 50h10 10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<marker id="m"><circle r="1"/></marker>
	<path d="M10 50 h10 10"/>
</svg>

```
