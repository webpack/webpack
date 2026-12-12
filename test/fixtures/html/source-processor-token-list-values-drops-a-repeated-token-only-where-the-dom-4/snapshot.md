## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] attr[15,22|24,27|23,24|27,28]" open[11,29|12,14] text[29,30] close[30,38|32,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="table" name[1,6] content[7,30] startTag[0,7] endTag[30,38]
        childNodes: Element[7,38] name="tbody" name[8,10] content[11,38]
          childNodes: Element[7,38] name="tr" name[8,10] content[11,38] startTag[7,11]
            childNodes: Element[11,38] name="td" name[12,14] content[29,38] startTag[11,29]
              attributes: Attribute[15,28] name="headers" value="h h" name[15,22] value[24,27]
              childNodes: Text[29,30] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td headers="h h">c</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td headers="h h">c</table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td headers="h h">c</table>
```
