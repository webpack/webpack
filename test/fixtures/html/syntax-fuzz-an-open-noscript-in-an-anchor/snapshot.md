## tokenizes: tokens

```
open[0,3|1,2] open[3,13|4,12] open[13,17|14,16] close[17,28|19,27] open[28,37|29,35] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="a" name[1,2] content[3,37] startTag[0,3]
        childNodes: Element[3,37] name="noscript" name[4,12] content[13,37] startTag[3,13]
          childNodes: Element[13,37] name="ul" name[14,16] content[17,37] startTag[13,17]
            childNodes: Element[28,37] name="aaaaaa" name[29,35] content[37,37] startTag[28,37]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[17,28]:unexpected-end-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a><noscript><ul></aaaaaaaa><aaaaaa >
```
