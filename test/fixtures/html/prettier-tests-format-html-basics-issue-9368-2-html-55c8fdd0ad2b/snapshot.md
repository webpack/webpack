## tokenizes: tokens

```
open[0,8|1,7] text[8,9] close[9,18|11,17] text[18,19] open[19,27|20,26] text[27,28] close[28,37|30,36] text[37,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="strong" name[1,7] content[8,9] startTag[0,8] endTag[9,18]
        childNodes: Text[8,9] value="a"
      childNodes[1]: Text[18,19] value="-"
      childNodes[2]: Element[19,37] name="strong" name[20,26] content[27,28] startTag[19,27] endTag[28,37]
        childNodes: Text[27,28] value="b"
      childNodes[3]: Text[37,39] value="-\n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<strong>a</strong>-<strong>b</strong>-

```
