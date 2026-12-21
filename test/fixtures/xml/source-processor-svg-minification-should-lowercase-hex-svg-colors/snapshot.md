## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,50|52,56|51,52|56,57]" attr[58,64|66,73|65,66|73,74]" attr[75,76|78,82|77,78|82,83]" open[40,85|41,45|83,84]/ attr[91,95|97,106|96,97|106,107]" attr[108,109|111,115|110,111|115,116]" open[85,118|86,90|116,117]/ close[118,124|120,123] text[124,125] end=125
```

## parses: tree

```
Document[0,125]
  childNodes: Element[0,124] name="svg" name[1,4] content[40,118] startTag[0,40] endTag[118,124]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,85] name="path" selfClosing name[41,45] content[85,85] startTag[40,85]
      attributes[0]: Attribute[46,57] name="fill" value="#FFF" name[46,50] value[52,56]
      attributes[1]: Attribute[58,74] name="stroke" value="#C8102E" name[58,64] value[66,73]
      attributes[2]: Attribute[75,83] name="d" value="M0 0" name[75,76] value[78,82]
    childNodes[1]: Element[85,118] name="path" selfClosing name[86,90] content[118,118] startTag[85,118]
      attributes[0]: Attribute[91,107] name="fill" value="#ABCDEF80" name[91,95] value[97,106]
      attributes[1]: Attribute[108,116] name="d" value="M0 0" name[108,109] value[111,115]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" stroke="#C8102E" d="M0 0"/><path fill="#ABCDEF80" d="M0 0"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" stroke="#C8102E" d="M0 0"/><path fill="#ABCDEF80" d="M0 0"/></svg>

```

## prints {"xml":true,"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff" stroke="#c8102e" d="M0 0"/><path fill="#ABCDEF80" d="M0 0"/></svg>
```
