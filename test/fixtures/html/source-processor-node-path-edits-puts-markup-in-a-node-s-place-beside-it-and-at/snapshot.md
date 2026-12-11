## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,19|14,18] text[19,20] close[20,27|22,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[5,27] startTag[0,5] endTag[27,33]
        childNodes[0]: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[13,27] name="span" name[14,18] content[19,20] startTag[13,19] endTag[20,27]
          childNodes: Text[19,20] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p><span>b</span></div>
```
