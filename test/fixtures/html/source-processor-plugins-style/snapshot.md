## tokenizes: tokens

```
open[0,7|1,6] text[7,15] close[15,23|17,22] open[23,26|24,25] text[26,29] close[29,33|31,32] text[33,34] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,23] name="style" name[1,6] content[7,15] startTag[0,7] endTag[15,23]
        childNodes: Text[7,15] value="a{top:0}"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[23,33] name="p" name[24,25] content[26,29] startTag[23,26] endTag[29,33]
        childNodes: Text[26,29] value="One"
      childNodes[1]: Text[33,34] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{top:0}</style><p>One</p>

```
