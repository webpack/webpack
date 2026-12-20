## tokenizes: tokens

```
open[0,3|1,2] text[3,8] close[8,12|10,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="i" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
        childNodes: Text[3,8] value="inner"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<i>inner</i>
```
