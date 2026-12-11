## tokenizes: tokens

```
open[0,9|1,8] text[9,12] close[12,22|14,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="listing" name[1,8] content[9,12] startTag[0,9] endTag[12,22]
        childNodes: Text[9,12] value="\nx"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<listing>

x</listing>
```
