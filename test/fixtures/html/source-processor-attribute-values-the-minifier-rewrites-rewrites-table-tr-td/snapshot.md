## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] attr[15,22|24,27|23,24|27,28]' attr[29,36|38,40|37,38|40,41]' open[11,42|12,14] text[42,43] close[43,51|45,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="table" name[1,6] content[7,43] startTag[0,7] endTag[43,51]
        childNodes: Element[7,51] name="tbody" name[8,10] content[11,51]
          childNodes: Element[7,51] name="tr" name[8,10] content[11,51] startTag[7,11]
            childNodes: Element[11,51] name="td" name[12,14] content[42,51] startTag[11,42]
              attributes[0]: Attribute[15,28] name="colspan" value=" 02" name[15,22] value[24,27]
              attributes[1]: Attribute[29,41] name="rowspan" value="+3" name[29,36] value[38,40]
              childNodes: Text[42,43] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td colspan=' 02' rowspan='+3'>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td colspan=2 rowspan=+3>x</table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td colspan=' 02' rowspan='+3'>x</table>
```
