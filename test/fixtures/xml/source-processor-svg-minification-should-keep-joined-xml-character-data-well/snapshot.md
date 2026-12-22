## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,53|43,51|51,52]/ text[53,54] close[54,60|56,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,60] name="svg" name[1,4] content[40,54] startTag[0,40] endTag[54,60]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="]]"
    childNodes[1]: Element[42,53] name="metadata" selfClosing name[43,51] content[53,53] startTag[42,53]
    childNodes[2]: Text[53,54] value=">"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">]]<metadata/>></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">]]&gt;</svg>
```
