## tokenizes: tokens

```
open[0,9|1,8] open[9,15|10,14] close[15,22|17,21] text[22,27] close[27,37|29,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="listing" name[1,8] content[9,27] startTag[0,9] endTag[27,37]
        childNodes[0]: Element[9,22] name="span" name[10,14] content[15,15] startTag[9,15] endTag[15,22]
        childNodes[1]: Text[22,27] value="\nkeep"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<listing><span></span>
keep</listing>
```
