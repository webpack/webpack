## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,51|53,54|52,53|54,55]" open[40,57|41,45|55,56]/ close[57,63|59,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,63] name="svg" name[1,4] content[40,57] startTag[0,40] endTag[57,63]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,57] name="rect" selfClosing name[41,45] content[57,57] startTag[40,57]
      attributes: Attribute[46,55] name="class" value="a" name[46,51] value[53,54]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect class="a"/></svg>
```
