## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] open[8,18|9,17] open[18,21|19,20] close[21,32|23,31] open[32,36|33,35] text[36,37] close[37,42|39,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="ul" name[1,3] content[4,37] startTag[0,4] endTag[37,42]
        childNodes: Element[4,37] name="li" name[5,7] content[8,37] startTag[4,8]
          childNodes: Element[8,37] name="noscript" name[9,17] content[18,37] startTag[8,18]
            childNodes[0]: Element[18,32] name="p" name[19,20] content[21,32] startTag[18,21]
            childNodes[1]: Element[32,37] name="li" name[33,35] content[36,37] startTag[32,36]
              childNodes: Text[36,37] value="a"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[21,32]:unexpected-end-tag warning[37,42]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<ul><li><noscript><p></noscript><li>a</ul>
```
