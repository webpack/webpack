## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,18|15,17] open[18,22|19,21] text[22,23] close[23,31|25,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="table" name[1,6] content[7,23] startTag[0,7] endTag[23,31]
        childNodes: Element[7,31] name="tbody" name[8,13] content[14,31] startTag[7,14]
          childNodes: Element[14,31] name="tr" name[15,17] content[18,31] startTag[14,18]
            childNodes: Element[18,31] name="td" name[19,21] content[22,31] startTag[18,22]
              childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tbody><tr><td>x</td></tr></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><tbody><tr><td>x</table>
```
