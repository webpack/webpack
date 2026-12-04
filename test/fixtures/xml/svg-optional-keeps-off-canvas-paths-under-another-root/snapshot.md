## tokenizes: tokens

```
attr[3,8|10,36|9,10|36,37]" open[0,38|1,2] attr[44,45|47,56|46,47|56,57]" open[38,59|39,43|57,58]/ close[59,63|61,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,63] name="g" name[1,2] content[38,59] startTag[0,38] endTag[59,63]
    attributes: Attribute[3,37] name="xmlns" value="http://www.w3.org/2000/svg" name[3,8] value[10,36]
    childNodes: Element[38,59] name="path" selfClosing name[39,43] content[59,59] startTag[38,59]
      attributes: Attribute[44,57] name="d" value="M-90 10h1" name[44,45] value[47,56]
```

## prints {"xml":true,"mode":"minify"}: code

```
<g xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></g>
```

## prints {"xml":true,"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<g xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></g>
```
