## tokenizes: tokens

```
open[0,5|1,4] text[5,8] close[8,14|10,13] open[14,22|15,21] text[22,25] close[25,34|27,33] open[34,43|35,42] text[43,46] close[46,56|48,55] text[56,57] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="xmp" name[1,4] content[5,8] startTag[0,5] endTag[8,14]
        childNodes: Text[5,8] value="<b>"
      childNodes[1]: Element[14,34] name="iframe" name[15,21] content[22,25] startTag[14,22] endTag[25,34]
        childNodes: Text[22,25] value="<b>"
      childNodes[2]: Element[34,56] name="noembed" name[35,42] content[43,46] startTag[34,43] endTag[46,56]
        childNodes: Text[43,46] value="<b>"
      childNodes[3]: Text[56,57] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<xmp><b></xmp><iframe><b></iframe><noembed><b></noembed>x
```
