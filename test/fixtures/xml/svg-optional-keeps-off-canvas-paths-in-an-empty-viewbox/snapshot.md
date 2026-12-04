## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" attr[23,28|30,56|29,30|56,57]" open[0,58|1,4] attr[64,65|67,76|66,67|76,77]" open[58,79|59,63|77,78]/ close[79,85|81,84] text[85,86] end=86
```

## parses: tree

```
Document[0,86]
  childNodes: Element[0,85] name="svg" name[1,4] content[58,79] startTag[0,58] endTag[79,85]
    attributes[0]: Attribute[5,22] name="viewBox" value="0 0 0 0" name[5,12] value[14,21]
    attributes[1]: Attribute[23,57] name="xmlns" value="http://www.w3.org/2000/svg" name[23,28] value[30,56]
    childNodes: Element[58,79] name="path" selfClosing name[59,63] content[79,79] startTag[58,79]
      attributes: Attribute[64,77] name="d" value="M-90 10h1" name[64,65] value[67,76]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 0 0" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```

## prints {"xml":true,"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<svg viewBox="0 0 0 0" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```
