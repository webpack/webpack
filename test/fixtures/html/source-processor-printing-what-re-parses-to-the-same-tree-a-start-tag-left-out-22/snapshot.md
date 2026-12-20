## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,22|18,21] close[22,33|24,32] open[33,37|34,36] open[37,41|38,40] text[41,42] close[42,50|44,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="table" name[1,6] content[7,42] startTag[0,7] endTag[42,50]
        childNodes[0]: Element[7,22] name="colgroup" name[8,16] content[17,22] startTag[7,17]
          childNodes: Element[17,22] name="col" selfClosing name[18,21] content[22,22] startTag[17,22]
        childNodes[1]: Element[33,50] name="tbody" name[34,36] content[37,50]
          childNodes: Element[33,50] name="tr" name[34,36] content[37,50] startTag[33,37]
            childNodes: Element[37,50] name="td" name[38,40] content[41,50] startTag[37,41]
              childNodes: Text[41,42] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><col /></colgroup><tr><td>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><col><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><col></colgroup><tr><td>x</table>
```
