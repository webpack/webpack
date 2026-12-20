## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] open[15,19|16,18] open[19,23|20,22] text[23,24] close[24,29|26,28] close[29,34|31,33] open[34,38|35,37] open[38,42|39,41] open[42,46|43,45] text[46,47] close[47,52|49,51] close[52,57|54,56] close[57,65|59,64] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,65] name="table" name[1,6] content[7,57] startTag[0,7] endTag[57,65]
        childNodes: Element[7,65] name="tbody" name[8,10] content[11,65]
          childNodes: Element[7,65] name="tr" name[8,10] content[11,65] startTag[7,11]
            childNodes[0]: Element[11,34] name="th" name[12,14] content[15,34] startTag[11,15]
              childNodes: Element[15,34] name="ol" name[16,18] content[19,29] startTag[15,19] endTag[29,34]
                childNodes: Element[19,29] name="li" name[20,22] content[23,24] startTag[19,23] endTag[24,29]
                  childNodes: Text[23,24] value="a"
            childNodes[1]: Element[34,65] name="th" name[35,37] content[38,65] startTag[34,38]
              childNodes: Element[38,57] name="ol" name[39,41] content[42,52] startTag[38,42] endTag[52,57]
                childNodes: Element[42,52] name="li" name[43,45] content[46,47] startTag[42,46] endTag[47,52]
                  childNodes: Text[46,47] value="b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><th><ol><li>a</li></ol></th><th><ol><li>b</li></ol></th></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><th><ol><li>a</ol><th><ol><li>b</ol></table>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<table><tr><th><ol><li>a</ol><th><ol><li>b</ol></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><th><ol><li>a</li></ol><th><ol><li>b</li></ol></table>
```
