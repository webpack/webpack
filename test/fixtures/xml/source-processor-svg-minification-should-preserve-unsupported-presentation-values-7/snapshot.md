## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,79|59,60|79,80]" attr[81,97|99,118|98,99|118,119]" open[40,121|41,45|119,120]/ close[121,127|123,126] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,127] name="svg" name[1,4] content[40,121] startTag[0,40] endTag[121,127]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,121] name="path" selfClosing name[41,45] content[121,121] startTag[40,121]
      attributes[0]: Attribute[46,80] name="stroke-width" value="calc(001px + 002px)" name[46,58] value[60,79]
      attributes[1]: Attribute[81,119] name="stroke-dasharray" value="calc(001px + 002px)" name[81,97] value[99,118]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path
  stroke-width="calc(001px + 002px)" stroke-dasharray="calc(001px + 002px)"
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="calc(001px + 002px)" stroke-dasharray="calc(001px + 002px)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="calc(001px + 002px)" stroke-dasharray="calc(001px + 002px)"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="calc(001px + 002px)" stroke-dasharray="calc(001px + 002px)"/></svg>
```
