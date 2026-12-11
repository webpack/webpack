## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,17|14,16] text[17,18] close[18,23|20,22] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[5,23] startTag[0,5] endTag[23,29]
        childNodes[0]: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[13,23] name="em" name[14,16] content[17,18] startTag[13,17] endTag[18,23]
          childNodes: Text[17,18] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p><em>b</em></div>
```
