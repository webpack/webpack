## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] open[23,27|24,26] text[27,28] close[28,33|30,32] close[33,39|35,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="dir" name[1,4] content[23,33] startTag[0,23] endTag[33,39]
        attributes: Attribute[5,22] name="compact" value="compact" name[5,12] value[14,21]
        childNodes: Element[23,33] name="li" name[24,26] content[27,28] startTag[23,27] endTag[28,33]
          childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<dir compact="compact"><li>x</li></dir>
```

## prints {"mode":"minify"}: code

```
<dir compact><li>x</dir>
```
