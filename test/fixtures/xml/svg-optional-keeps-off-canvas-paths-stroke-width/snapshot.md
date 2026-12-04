## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,39|41,42|40,41|42,43]" attr[44,49|51,77|50,51|77,78]" open[0,79|1,4] attr[85,86|88,97|87,88|97,98]" open[79,100|80,84|98,99]/ close[100,106|102,105] text[106,107] end=107
```

## parses: tree

```
Document[0,107]
  childNodes: Element[0,106] name="svg" name[1,4] content[79,100] startTag[0,79] endTag[100,106]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,43] name="stroke-width" value="2" name[27,39] value[41,42]
    attributes[2]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    childNodes: Element[79,100] name="path" selfClosing name[80,84] content[100,100] startTag[79,100]
      attributes: Attribute[85,98] name="d" value="M-90 10h1" name[85,86] value[88,97]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" stroke-width="2" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```

## prints {"xml":true,"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<svg viewBox="0 0 100 100" stroke-width="2" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```
