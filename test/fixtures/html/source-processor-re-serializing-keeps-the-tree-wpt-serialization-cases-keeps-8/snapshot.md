## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] open[9,12|10,11] open[12,15|13,14] close[15,19|17,18] close[19,23|21,22] open[23,26|24,25] text[26,27] close[27,31|29,30] open[31,34|32,33] open[34,37|35,36] text[37,38] close[38,42|40,41] close[42,46|44,45] close[46,50|48,49] close[50,57|52,56] end=57
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="span" name[1,5] content[6,50] startTag[0,6] endTag[50,57]
        childNodes: Element[6,50] name="a" name[7,8] content[9,46] startTag[6,9] endTag[46,50]
          childNodes[0]: Element[9,23] name="b" name[10,11] content[12,19] startTag[9,12] endTag[19,23]
            childNodes: Element[12,19] name="c" name[13,14] content[15,15] startTag[12,15] endTag[15,19]
          childNodes[1]: Element[23,31] name="d" name[24,25] content[26,27] startTag[23,26] endTag[27,31]
            childNodes: Text[26,27] value="e"
          childNodes[2]: Element[31,46] name="f" name[32,33] content[34,42] startTag[31,34] endTag[42,46]
            childNodes: Element[34,42] name="g" name[35,36] content[37,38] startTag[34,37] endTag[38,42]
              childNodes: Text[37,38] value="h"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><a><b><c></c></b><d>e</d><f><g>h</g></f></a></span>
```

## prints {"mode":"beautify"}: code

```
<span><a><b><c></c></b><d>e</d><f><g>h</g></f></a></span>
```
