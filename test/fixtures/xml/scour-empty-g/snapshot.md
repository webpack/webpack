## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] open[98,102|99,100|100,101]/ text[102,105] attr[108,117|119,135|118,119|135,136]" open[105,137|106,107] text[137,142] attr[148,153|155,158|154,155|158,159]" attr[160,166|168,171|167,168|171,172]" attr[173,177|179,184|178,179|184,185]" open[142,188|143,147|186,187]/ text[188,191] close[191,195|193,194] text[195,196] close[196,202|198,201] text[202,203] end=203
```

## parses: tree

```
Document[0,203]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,202] name="svg" name[56,59] content[95,196] startTag[55,95] endTag[196,202]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,102] name="g" selfClosing name[99,100] content[102,102] startTag[98,102]
    childNodes[2]: Text[102,105] value="\n  "
    childNodes[3]: Element[105,195] name="g" name[106,107] content[137,191] startTag[105,137] endTag[191,195]
      attributes: Attribute[108,136] name="transform" value="translate(10,10)" name[108,117] value[119,135]
      childNodes[0]: Text[137,142] value="\n    "
      childNodes[1]: Element[142,188] name="rect" selfClosing name[143,147] content[188,188] startTag[142,188]
        attributes[0]: Attribute[148,159] name="width" value="300" name[148,153] value[155,158]
        attributes[1]: Attribute[160,172] name="height" value="200" name[160,166] value[168,171]
        attributes[2]: Attribute[173,185] name="fill" value="green" name[173,177] value[179,184]
      childNodes[2]: Text[188,191] value="\n  "
    childNodes[4]: Text[195,196] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <g/>
  <g transform="translate(10,10)">
    <rect width="300" height="200" fill="green"/>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <g/>
  <g transform="translate(10,10)">
    <rect width="300" height="200" fill="green"/>
  </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h300v200H0" fill="green" transform="translate(10,10)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <g/>
  <g transform="translate(10,10)">
    <rect width="300" height="200" fill="green"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <g/>
  <g transform="translate(10,10)">
    <rect width="300" height="200" fill="green" />
  </g>
</svg>

```
