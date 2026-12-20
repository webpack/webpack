## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,21|17,18|21,22]" open[5,23|6,10] text[23,24] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,5] name="svg" svg name[1,4] content[5,5] startTag[0,5]
      childNodes[1]: Element[5,24] name="font" name[6,10] content[23,24] startTag[5,23]
        attributes: Attribute[11,22] name="color" value="red" name[11,16] value[18,21]
        childNodes: Text[23,24] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,23]:unexpected-html-element-in-foreign-content warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg></svg><font color="red">x</font>
```

## prints {"mode":"minify"}: code

```
<svg></svg><font color=red>x</font>
```

## prints {"mode":"copy"}: code

```
<svg><font color="red">x
```
