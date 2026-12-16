## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] open[12,16|13,15] open[16,20|17,19] text[20,21] close[21,29|23,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="table" name[1,6] content[7,21] startTag[0,7] endTag[21,29]
        childNodes[0]: Element[7,12] name="colgroup" name[8,11] content[12,12]
          childNodes: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
        childNodes[1]: Element[12,29] name="tbody" name[13,15] content[16,29]
          childNodes: Element[12,29] name="tr" name[13,15] content[16,29] startTag[12,16]
            childNodes: Element[16,29] name="td" name[17,19] content[20,29] startTag[16,20]
              childNodes: Text[20,21] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><col /><tr><td>a</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><col><tr><td>a</table>
```

## prints {"mode":"copy"}: code

```
<table><col><tr><td>a</table>
```
