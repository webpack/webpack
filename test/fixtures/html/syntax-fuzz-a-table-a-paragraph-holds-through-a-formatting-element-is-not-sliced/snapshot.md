## tokenizes: tokens

```
attr[5,10|12,13|11,12|13,14]" open[0,15|1,4] open[15,18|16,17] open[18,21|19,20] open[21,28|22,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[15,28] startTag[0,15]
        attributes: Attribute[5,14] name="class" value="x" name[5,10] value[12,13]
        childNodes: Element[15,28] name="p" name[16,17] content[18,28] startTag[15,18]
          childNodes: Element[18,28] name="b" name[19,20] content[21,28] startTag[18,21]
            childNodes: Element[21,28] name="table" name[22,27] content[28,28] startTag[21,28]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div class="x"><p><b><table></table></b></p></div>
```

## prints {"mode":"minify"}: code

```
<div class=x><p><b><table></table></b></div>
```

## prints {"mode":"copy"}: code

```
<div class="x"><p><b><table>
```
