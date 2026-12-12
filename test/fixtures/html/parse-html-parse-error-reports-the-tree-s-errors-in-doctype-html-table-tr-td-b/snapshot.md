## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,26|23,25] open[26,30|27,29] open[30,33|31,32] close[33,38|35,37] open[38,42|39,41] close[42,50|44,49] close[50,55|52,54] close[55,65|57,64] end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,50] name="table" name[16,21] content[22,42] startTag[15,22] endTag[42,50]
        childNodes: Element[22,50] name="tbody" name[23,25] content[26,50]
          childNodes: Element[22,50] name="tr" name[23,25] content[26,50] startTag[22,26]
            childNodes[0]: Element[26,38] name="td" name[27,29] content[30,33] startTag[26,30] endTag[33,38]
              childNodes: Element[30,33] name="b" name[31,32] content[33,33] startTag[30,33]
            childNodes[1]: Element[38,50] name="td" name[39,41] content[42,50] startTag[38,42]
```

## parses: errors

```
warning[33,38]:unexpected-cell-end-tag warning[50,55]:unexpected-end-tag warning[55,65]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><tr><td><b></b></td><td></td></tr></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><tr><td><b></b><td></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tr><td><b></td><td></table></td></caption>
```
