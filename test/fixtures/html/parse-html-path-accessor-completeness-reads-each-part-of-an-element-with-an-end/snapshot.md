## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,24|18,23] attr[29,30|31,32] open[24,33|25,28] text[33,34] close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="table" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Element[7,24] name="tbody" name[8,10] content[11,24]
          childNodes: Element[7,24] name="tr" name[8,10] content[11,24] startTag[7,11]
            childNodes: Element[11,24] name="td" name[12,14] content[15,24] startTag[11,15]
              childNodes: Text[15,16] value="x"
      childNodes[1]: Element[24,40] name="div" name[25,28] content[33,34] startTag[24,33] endTag[34,40]
        attributes: Attribute[29,32] name="a" value="1" name[29,30] value[31,32]
        childNodes: Text[33,34] value="y"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>x</td></tr></table><div a="1">y</div>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>x</table><div a=1>y</div>
```

## prints {"mode":"copy"}: code

```
<table><tr><td>x</table><div a=1>y</div>
```
