## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,22|18,21] close[22,33|24,32] open[33,37|34,36] open[37,41|38,40] text[41,42] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="table" name[1,6] content[7,42] startTag[0,7]
        childNodes[0]: Element[7,22] name="colgroup" name[8,16] content[17,22] startTag[7,17]
          childNodes: Element[17,22] name="col" selfClosing name[18,21] content[22,22] startTag[17,22]
        childNodes[1]: Element[33,42] name="tbody" name[34,36] content[37,42]
          childNodes: Element[33,42] name="tr" name[34,36] content[37,42] startTag[33,37]
            childNodes: Element[37,42] name="td" name[38,40] content[41,42] startTag[37,41]
              childNodes: Text[41,42] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[42,42]:expected-closing-tag-but-got-eof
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
<table><colgroup><col></colgroup><tr><td>x
```
