## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,24|21,23] text[24,25] open[25,29|26,28] text[29,30] close[30,35|32,34] close[35,40|37,39] text[40,41] close[41,47|43,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,47] name="div" name[16,19] content[20,41] startTag[15,20] endTag[41,47]
        childNodes[0]: Element[20,40] name="rt" name[21,23] content[24,35] startTag[20,24] endTag[35,40]
          childNodes[0]: Text[24,25] value="a"
          childNodes[1]: Element[25,35] name="rt" name[26,28] content[29,30] startTag[25,29] endTag[30,35]
            childNodes: Text[29,30] value="b"
        childNodes[1]: Text[40,41] value="c"
```

## parses: errors

```
warning[20,24]:unexpected-start-tag warning[25,29]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div><rt>a<rt>b</rt></rt>c</div>
```
